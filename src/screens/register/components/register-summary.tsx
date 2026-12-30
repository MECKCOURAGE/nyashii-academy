import { ChatCircleDotsIcon } from "@phosphor-icons/react/dist/ssr/ChatCircleDots";
import { InfoIcon } from "@phosphor-icons/react/dist/ssr/Info";
import { PhoneIcon } from "@phosphor-icons/react/dist/ssr/Phone";
import { TagIcon } from "@phosphor-icons/react/dist/ssr/Tag";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import BeginnersPrice from "@/components/ui/beginners-price";
import Card from "@/components/ui/card";
import FactRows from "@/components/ui/fact-rows";
import { Kicker } from "@/components/ui/section-title";
import SpotsLeft, { SpotsDots } from "@/components/ui/spots-left";
import WhileDiscount from "@/components/ui/while-discount";
import { register } from "@/data/register";
import { site } from "@/data/site";

const { summary } = register;

/** The two ways to ask, in the order they are shown. */
const contacts = [
  {
    label: "WhatsApp",
    href: site.contact.whatsappHref,
    icon: <WhatsappLogoIcon size={22} weight="fill" aria-hidden="true" />,
    newTab: true,
  },
  {
    label: "Call",
    href: site.contact.phoneHref,
    icon: <PhoneIcon size={22} weight="fill" aria-hidden="true" />,
    newTab: false,
  },
];

/**
 * Beside the form (above it on phones): what is being registered for. The class, its fee with
 * the live discount, when it starts and how long it runs; then the discount counter, and who to ask.
 */
export default function RegisterSummary() {
  return (
    <aside
      aria-label={summary.title}
      className="grid content-start gap-4 lg:sticky lg:top-24 lg:col-start-2 lg:row-start-1"
    >
      <Card className="grid gap-4">
        <Kicker>{summary.title}</Kicker>
        <p className="heading-6 -mt-2">{summary.className}</p>
        <FactRows
          facts={[
            { label: summary.labels.fee, value: <BeginnersPrice count="none" className="justify-end" /> },
            { label: summary.labels.starts, value: site.start.short },
            { label: summary.labels.length, value: summary.length },
          ]}
        />

        {/* The counter. Once every discounted spot is paid for, one line says so instead. */}
        <WhileDiscount fallback={<p className="caption-1 rounded-2xl bg-tint-2 p-4">{summary.soldOut}</p>}>
          <div className="grid gap-2 pt-4 pb-2">
            <p className="caption-1 flex items-start gap-1.5">
              <TagIcon size={16} className="mt-0.5 shrink-0" />
              <span>{summary.discount}</span>
            </p>
            <SpotsDots />
            <p className="caption-1">
              <SpotsLeft />
            </p>
            {/* Always on one line: on narrow phones the words shrink a little to fit. */}
            <p className="caption-5 flex items-center gap-1 whitespace-nowrap text-muted max-[389.98px]:text-[11px] max-[359.98px]:text-[10px] max-[359.98px]:tracking-tight">
              <InfoIcon size={12} aria-hidden="true" className="shrink-0" />
              <span>{summary.counterRule}</span>
            </p>
          </div>
        </WhileDiscount>
      </Card>

      {/* Who to ask: a leather label with a line of stitches just inside its edge. */}
      <div className="on-dark relative isolate grid gap-4 overflow-hidden rounded-3xl bg-leather p-5 text-white md:p-6">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 -z-1 rounded-2xl border border-dashed border-tan/50"
        />
        <ChatCircleDotsIcon
          size={120}
          weight="fill"
          aria-hidden="true"
          className="pointer-events-none absolute -top-7 -right-5 -z-1 rotate-12 text-white/7"
        />
        <p className="heading-6">{summary.questions}</p>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
          {contacts.map(({ label, href, icon, newTab }) => (
            <a
              key={label}
              href={href}
              {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
              className="group/contact flex items-center gap-3 rounded-2xl bg-white p-2.5 pr-4 text-leather transition-[background-color,scale] duration-300 ease-weighted hover:bg-tint-3 active:scale-[0.98]"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-tint-3 transition-colors duration-300 ease-weighted group-hover/contact:bg-leather group-hover/contact:text-white">
                {icon}
              </span>
              <span className="grid min-w-0 flex-1">
                <span className="caption-2 text-leather/80">{label}</span>
                <span className="body-4 tabular-nums">{site.contact.phone}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </aside>
  );
}
