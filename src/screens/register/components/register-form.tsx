"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr/WarningCircle";
import { yupResolver } from "@hookform/resolvers/yup";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { Callout } from "@/components/ui/marks";
import MultiStepForm from "@/components/ui/multi-step-form";
import { amountDue, pricing } from "@/data/pricing";
import { register } from "@/data/register";
import { useScrollTo } from "@/hooks/use-scroll-to";
import { createPendingReference, payOnline } from "@/lib/payments";
import { STEP_FIELDS, certificateName, emptyRegistration, registerSchema } from "@/lib/register-schema";
import { spots } from "@/lib/spots-store";
import PaymentFields, { type PayMethod } from "./payment-fields";
import { PaidCard, PendingCard, ProcessingCard, type Paid, type Pending } from "./register-result";
import { LocationStep, PersonalStep } from "./register-steps";

/** Where the visitor is: filling the form in, waiting for a payment, or reading the result. */
type Stage =
  | { name: "form" }
  | { name: "processing" }
  | { name: "paid"; result: Paid }
  | { name: "pending"; result: Pending };

const { groups } = register;

const steps = [
  { id: "personal", title: groups.personal, content: <PersonalStep /> },
  { id: "location", title: groups.location, content: <LocationStep /> },
  { id: "payment", title: groups.payment, content: <PaymentFields /> },
];

/** The second click of a double-click on "Next" must not send the step that has just appeared. */
const DOUBLE_CLICK_MS = 500;

/**
 * The registration form, in three steps, and what follows it.
 *
 * Each step is checked before the next one shows (lib/register-schema.ts): anything wrong is
 * marked and the first such field is brought into view. What was typed is kept when going back.
 * After the last step it depends on how the visitor chose to pay:
 *
 * - Pay online: the payment goes to the provider, and ONLY when the provider confirms it does a
 *   discounted spot get taken (if the payment was at the discount price).
 * - Pay at the factory: a pending reference is made. Nothing is paid, so no spot is taken.
 *
 * A payment that fails brings the visitor back to what they typed. Once they are registered the
 * form is emptied, so nothing personal stays on the page behind the result.
 *
 * SAMPLE: nothing typed here is sent or stored yet. When it is, send it in the body of a request,
 * never in an address, together with the class and its start date (every registration is for the
 * Beginners Class).
 */
export default function RegisterForm() {
  const scrollTo = useScrollTo();
  const wrap = useRef<HTMLDivElement>(null);

  const form = useForm({ resolver: yupResolver(registerSchema), defaultValues: emptyRegistration, mode: "onBlur" });
  const { control, trigger, getFieldState, getValues, reset } = form;
  const payMethod = useWatch({ control, name: "payMethod" }) as PayMethod;

  const [stage, setStage] = useState<Stage>({ name: "form" });
  const [step, setStep] = useState(0);
  const movedAt = useRef(-DOUBLE_CLICK_MS);
  const [paymentFailed, setPaymentFailed] = useState(false);

  // When the step changes, or the form gives way to a result, bring the top of it into view and
  // move the keyboard there, so the next thing read is what just appeared.
  const place = stage.name === "form" ? `step ${step}` : stage.name;
  const shown = useRef(place);
  useEffect(() => {
    if (shown.current === place) return;
    shown.current = place;
    const box = wrap.current;
    if (!box) return;
    box
      .querySelector<HTMLElement>(place.startsWith("step") ? "[data-step-title]" : "[data-step-focus]")
      ?.focus({ preventScroll: true });
    scrollTo(box);
  }, [place, scrollTo]);

  function goTo(next: number) {
    setStep(next);
  }

  /** Checks one step. If anything is wrong, brings the first wrong field into view. */
  async function checkStep(i: number): Promise<boolean> {
    if (await trigger(STEP_FIELDS[i])) return true;
    const wrong = STEP_FIELDS[i].filter((name) => getFieldState(name).invalid);
    const field = wrap.current?.querySelector<HTMLElement>(`[data-field="${wrong[0]}"]`);
    if (field) {
      const control = field.querySelector<HTMLElement>(`#${wrong[0]}`) ?? field.querySelector<HTMLElement>("input");
      control?.focus({ preventScroll: true });
      scrollTo(field, { where: "center" });
    }
    return false;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (event.timeStamp - movedAt.current < DOUBLE_CLICK_MS) return;
    const sentAt = event.timeStamp;
    setPaymentFailed(false);
    if (!(await checkStep(step))) return;

    movedAt.current = sentAt;
    if (step < steps.length - 1) return goTo(step + 1);
    await finish();
  }

  /** Every step is right: pay, or make a reference to pay with at the factory. */
  async function finish() {
    const values = registerSchema.cast(getValues());
    const registered = { certificateName: certificateName(values) };

    // Paying at the factory: a reference to bring along. No payment, so the counter stays put.
    if (values.payMethod === "factory") {
      setStage({ name: "pending", result: { ...registered, reference: createPendingReference() } });
      emptyForm();
      return;
    }

    const amount = amountDue(spots.left());
    const discounted = amount < pricing.fees.beginners;

    setStage({ name: "processing" });
    const payment = await payOnline({ amount });

    if (payment.status !== "confirmed") {
      setPaymentFailed(true);
      setStage({ name: "form" });
      return;
    }

    // The payment is confirmed: now, and only now, a discounted spot is taken.
    const spotsLeft = discounted ? spots.confirmPaid() : spots.left();
    setStage({
      name: "paid",
      result: { ...registered, reference: payment.reference, amount: payment.amount, discounted, spotsLeft },
    });
    emptyForm();
  }

  function emptyForm() {
    reset(emptyRegistration);
    goTo(0);
  }

  const startAgain = () => setStage({ name: "form" });

  return (
    // Links to "#form" land here.
    <div id="form" ref={wrap} className="min-w-0 lg:col-start-1 lg:row-start-1">
      {stage.name === "processing" && <ProcessingCard />}
      {stage.name === "paid" && <PaidCard result={stage.result} onAgain={startAgain} />}
      {stage.name === "pending" && <PendingCard result={stage.result} onAgain={startAgain} />}

      <FormProvider {...form}>
        <form
          // Should the browser ever send the form by itself, "post" keeps what was typed out of the address.
          method="post"
          noValidate
          hidden={stage.name !== "form"}
          aria-label={register.title}
          onSubmit={onSubmit}
          className="grid gap-4"
        >
          {paymentFailed && <Callout icon={<WarningCircleIcon size={16} />}>{register.paymentFailed}</Callout>}

          <MultiStepForm steps={steps} step={step} onStepChange={goTo} submitLabel={register.submit[payMethod]}/>
        </form>
      </FormProvider>
    </div>
  );
}
