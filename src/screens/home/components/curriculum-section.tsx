import type { ReactNode } from "react";
import Image from "next/image";
import { CalendarBlankIcon } from "@phosphor-icons/react/dist/ssr/CalendarBlank";
import { HourglassMediumIcon } from "@phosphor-icons/react/dist/ssr/HourglassMedium";
import BeginnersPrice from "@/components/ui/beginners-price";
import Button from "@/components/ui/button";
import { TickList } from "@/components/ui/marks";
import PriceSoon from "@/components/ui/price-soon";
import ScrollReveal from "@/components/ui/scroll-reveal";
import Section from "@/components/ui/section";
import SectionTitle from "@/components/ui/section-title";
import WhileDiscount from "@/components/ui/while-discount";
import { classes, curriculumLabels } from "@/data/classes";
import { hero } from "@/data/home";
import { isPriced, priceText, pricing } from "@/data/pricing";
import type { AcademyClass, ClassKey } from "@/data/types";
import CurriculumTabs from "./curriculum-tabs";

/** Is this the class the discount applies to? Its price is written by <BeginnersPrice>. */
const isDiscounted = (k: AcademyClass) => k.key === pricing.discount.classKey;

/** Each class's badge has a colour of its own, readable on a white tab and on the chosen, brown one. */
export const badgeCls: Record<ClassKey, string> = {
  beginners: "bg-olive-tint text-olive",
  intermediate: "bg-clay-tint text-clay",
  advanced: "bg-teal-tint text-teal",
  professional: "bg-burgundy-tint text-burgundy",
};

/** A class's tab: its level, its name in a coloured badge and what it costs. */
function ClassTab({ k }: { k: AcademyClass }) {
  return (
    <>
      <span className="caption-3 uppercase">Level {k.level}</span>
      <span className={`text-[12px] font-bold my-1 rounded-full px-2.5 py-0.5 ${badgeCls[k.key]}`}>{k.short}</span>
      <span className="caption-4">
        {isDiscounted(k) ? <BeginnersPrice count="short" /> : isPriced(k.key) ? priceText(k.key) : <PriceSoon small />}
      </span>
    </>
  );
}

/** One part of a class's curriculum: a small label and what it says. */
function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid content-start gap-2 rounded-2xl bg-tint-2 p-4">
      <dt className="caption-3 text-espresso">{label}</dt>
      <dd className="body-6">{children}</dd>
    </div>
  );
}

/**
 * A class's curriculum: a piece from the store beside it, then its promise, what it costs and
 * when it runs, and the four parts of the brief's breakdown. The class open for registration has
 * the Register button at the top.
 */
function ClassPanel({ k }: { k: AcademyClass }) {
  return (
    <article className="grid overflow-hidden rounded-3xl border border-hairline bg-white min-[900px]:grid-cols-[minmax(0,36%)_minmax(0,1fr)]">
      {/* Beside the text the picture is exactly as tall as the card; above it, on phones, it is 4:3. */}
      <figure className="@container relative aspect-4/3 max-h-[420px] w-full overflow-hidden bg-tint-2 min-[900px]:aspect-auto min-[900px]:max-h-none">
        <Image
          src={k.photo.src}
          alt={k.photo.alt}
          fill
          sizes="(min-width: 900px) 440px, 100vw"
          className="object-cover object-[50%_70%] min-[900px]:object-center"
        />
        {/* On one line: in a narrow picture the words shrink just enough (see the hero's captions). */}
        <figcaption className="caption-5 text-[14px] absolute inset-x-0 bottom-0 bg-linear-to-t from-espresso/85 to-transparent px-5 pt-12 pb-4 text-[min(0.75rem,calc((100cqw-1.5rem)/30.4))] tracking-tight whitespace-nowrap text-white @min-[412px]:px-6 @min-[412px]:pb-4">
          {k.photo.caption}
        </figcaption>
      </figure>

      <div className="grid content-start gap-4 p-4 md:p-6 lg:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className={`text-[12px] font-bold my-1 rounded-full px-2.5 py-0.5 ${badgeCls[k.key]}`}>{k.short}</span>
          {k.open ? (
            <Button href={hero.primary.href}>Register</Button>
          ) : (
            <span className="caption-1 inline-flex items-center gap-1.5 text-muted">
              <HourglassMediumIcon size={16} aria-hidden="true" />
              {k.status}
            </span>
          )}
        </div>
        <div className="grid gap-3">
          <h3 className="heading-5 md:heading-4">{k.tagline}</h3>
          {isDiscounted(k) ? (
            // With the discount showing, the price line is long: the schedule goes under it.
            <WhileDiscount
              fallback={
                <p className="body-3">
                  <BeginnersPrice /> | {k.schedule}
                </p>
              }
            >
              <p className="body-3 grid gap-1">
                <BeginnersPrice />
                <span className="body-4">{k.schedule}</span>
              </p>
            </WhileDiscount>
          ) : (
            <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {isPriced(k.key) ? <strong className="body-3">{priceText(k.key)}</strong> : <PriceSoon />}
              <span className="body-4 inline-flex items-center gap-1.5">
                <CalendarBlankIcon size={18} aria-hidden="true" />
                {k.schedule}
              </span>
            </p>
          )}
        </div>
        <dl className="grid gap-3 sm:grid-cols-2">
          <Fact label={curriculumLabels.who}>{k.who}</Fact>
          <Fact label={curriculumLabels.project}>{k.project}</Fact>
          <Fact label={curriculumLabels.learn}>
            <TickList items={k.learn} />
          </Fact>
          <Fact label={curriculumLabels.outcome}>{k.outcome}</Fact>
        </dl>
      </div>
    </article>
  );
}

/**
 * "Simplified Curriculum Breakdown (All 4 Classes)": a tab for each class, and under the tabs the
 * chosen class's curriculum. Links to /#curriculum land here.
 */
export default function CurriculumSection() {
  return (
    <Section id="curriculum" tone="tint" labelledBy="curriculum-title">
      <ScrollReveal>
        <SectionTitle
          id="curriculum-title"
          kicker={curriculumLabels.kicker}
          title={curriculumLabels.title}
          className="mb-8"
        />
      </ScrollReveal>

      <CurriculumTabs
        items={classes.map((k) => ({ key: k.key, tab: <ClassTab k={k} />, panel: <ClassPanel k={k} /> }))}
      />
    </Section>
  );
}
