import PageHead from "@/components/ui/page-head";
import { register } from "@/data/register";
import RegisterForm from "./components/register-form";
import RegisterSummary from "./components/register-summary";
import PageLogo from "@/components/layout/page-logo";


/*
 * Registration & Payment. The form sits on the left with a summary of the class beside it; on
 * phones the summary comes first, then the form. Every registration is for the Beginners Class.
 */
export default function Register() {
  return (
    <>
      <PageLogo />
      <PageHead  title={register.title} lead={register.lead} />
      <div className="container-site grid items-start gap-6 pb-16 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-10">
        <RegisterForm />
        <RegisterSummary />
      </div>
    </>
  );
}
