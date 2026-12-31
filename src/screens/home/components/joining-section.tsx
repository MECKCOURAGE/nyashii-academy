import type { ReactNode } from "react";
import { BookOpenTextIcon } from "@phosphor-icons/react/dist/ssr/BookOpenText";
import { CertificateIcon } from "@phosphor-icons/react/dist/ssr/Certificate";
import { HammerIcon } from "@phosphor-icons/react/dist/ssr/Hammer";
import { PackageIcon } from "@phosphor-icons/react/dist/ssr/Package";
import { ToolboxIcon } from "@phosphor-icons/react/dist/ssr/Toolbox";
import Button from "@/components/ui/button";
import { cardCls } from "@/components/ui/card";
import { IconTile } from "@/components/ui/marks";
import ScrollReveal from "@/components/ui/scroll-reveal";
import Section from "@/components/ui/section";
import SectionTitle, { Kicker } from "@/components/ui/section-title";
import { hero, included, steps } from "@/data/home";

/** The picture for each thing a student gets, by the `icon` name it carries in data/home.ts. */
const icons: Record<string, ReactNode> = {
  toolkit: <ToolboxIcon size={20} />,
  lessons: <BookOpenTextIcon size={20} />,
  training: <HammerIcon size={20} />,
  materials: <PackageIcon size={20} />,
  certificate: <CertificateIcon size={20} />,
};

/**
 * Joining the Academy, in one band: "Three steps to your spot" on the left (register, pay,
 * start, numbered down a line, then the Register button) and, in a card beside them, "Every
 * Student Gets (No Extra Fees)": the five things the fee covers. Below desktop the card comes
 * after the steps.
 *
 * Links to /#how land on the band, and links to /#included on the card.
 */
export default function JoiningSection() {
  const last = steps.items.length - 1;

  return (
    <Section
      id="how"
      labelledBy="how-title"
      innerClassName="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16"
    >
      <div>
        <ScrollReveal>
          <SectionTitle id="how-title" kicker={steps.kicker} title={steps.title} className="mb-8" />
        </ScrollReveal>

        <ol>
          {steps.items.map((step, i) => (
            <ScrollReveal
              as="li"
              key={step.n}
              delay={i * 80}
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4"
            >
              {/* The step's number, and under it the line that leads down to the next step. */}
              <div aria-hidden="true" className="grid grid-rows-[auto_1fr] justify-items-center">
                <span className="button-md grid size-10 place-items-center rounded-full bg-leather text-white">
                  {step.n}
                </span>
                {i < last && <span className="w-px bg-leather/25" />}
              </div>
              <div className={`grid content-start gap-2 ${i < last ? "pb-8" : ""}`}>
                <h3 className="heading-6">{step.title}</h3>
                <p className="body-3">{step.text}</p>
              </div>
            </ScrollReveal>
          ))}
        </ol>

        <ScrollReveal className="mt-8">
          <Button href={hero.primary.href}>{hero.primary.label}</Button>
        </ScrollReveal>
      </div>

      <ScrollReveal
        as="section"
        id="included"
        aria-labelledby="included-title"
        delay={120}
        className={`${cardCls()} md:p-8`}
      >
        <div className="grid gap-2">
          <Kicker>{included.kicker}</Kicker>
          <h2 id="included-title" className="heading-6 md:heading-5">
            {included.title}
          </h2>
          <p className="body-3 text-muted">{included.note}</p>
        </div>

        <ul className="mt-2 md:mt-4">
          {included.items.map((item) => (
            <li key={item.text} className="flex items-center gap-4 border-b border-hairline py-4 last:border-b-0 last:pb-0">
              <IconTile>{icons[item.icon]}</IconTile>
              <p className="title-3">{item.text}</p>
            </li>
          ))}
        </ul>
      </ScrollReveal>
    </Section>
  );
}
