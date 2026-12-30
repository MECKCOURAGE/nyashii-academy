import { QuestionIcon } from "@phosphor-icons/react/dist/ssr/Question";
import PageLogo from "@/components/layout/page-logo";
import Card from "@/components/ui/card";
import { Callout } from "@/components/ui/marks";
import PageHead from "@/components/ui/page-head";
import { hasOpenPoints, openPoints, policy, policySections, type PolicyPoint } from "@/data/policy";

/** One point: its first words in bold when they name it ("Refunds:"), and any open question under it. */
function Point({ text, confirm }: PolicyPoint) {
  const colon = text.indexOf(":");
  const named = colon > 0 && colon < 48;
  return (
    <li className="grid gap-2 border-b border-hairline py-4 last:border-b-0 last:pb-0">
      <p className="body-3">
        {named && <strong>{text.slice(0, colon + 1)}</strong>}
        {named ? text.slice(colon + 1) : text}
      </p>
      {confirm && (
        <p data-confirm="" className="caption-1 flex flex-wrap items-start gap-x-2 gap-y-1 rounded-2xl bg-clay-tint/50 px-3 py-2 text-clay">
          <span className="inline-flex items-center gap-1 font-bold whitespace-nowrap">
            <QuestionIcon size={16} weight="fill" aria-hidden="true" />
            {policy.confirmLabel}
          </span>
          <span className="min-w-48 flex-1">{confirm}</span>
        </p>
      )}
    </li>
  );
}

/*
 * Privacy and terms, in plain English: what happens to a visitor's details, what registering
 * means, and what the public certificate list shows. The wording is in data/policy.ts.
 */
export default function Policy() {
  return (
    <>
      <PageLogo />
      <PageHead kicker={policy.updated} title={policy.title} lead={policy.lead} className="max-w-[880px]" />

      <div className="container-site grid max-w-[880px] gap-6 pb-16">
        {hasOpenPoints && <Callout icon={<QuestionIcon size={16} />}>{policy.draft(openPoints)}</Callout>}

        <nav aria-label={policy.contents} className="flex flex-wrap gap-2">
          {policySections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="body-5 inline-flex min-h-11 items-center rounded-full border border-hairline px-4 py-2 transition-colors duration-300 ease-weighted hover:bg-tint-3"
            >
              {section.title}
            </a>
          ))}
        </nav>

        {policySections.map((section) => (
          <Card as="section" key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="grid gap-2">
            <h2 id={`${section.id}-title`} className="heading-6 md:heading-5">
              {section.title}
            </h2>
            {section.intro && <p className="body-3 text-muted">{section.intro}</p>}
            <ul>
              {section.points.map((point) => (
                <Point key={point.text} {...point} />
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </>
  );
}
