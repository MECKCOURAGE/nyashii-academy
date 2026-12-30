import Disclosure from "@/components/ui/disclosure";
import ScrollReveal from "@/components/ui/scroll-reveal";
import Section from "@/components/ui/section";
import SectionTitle from "@/components/ui/section-title";
import { faqs } from "@/data/faq";
import FeesAnswer from "./fees-answer";

/**
 * The same questions in the form search engines read (schema.org FAQPage). The fees answer is
 * given here with the full fee and the offer in words, since it cannot follow the live counter.
 */
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

/**
 * The questions in two columns. Each column is a list of its own, so an answer that opens moves only
 * the questions under it, never the one beside it. On phones the second list follows the first.
 */
const half = Math.ceil(faqs.length / 2);
const columns = [faqs.slice(0, half), faqs.slice(half)];

/**
 * "Quick FAQ": the brief's ten questions, each a card that opens to show its answer. Two in a row
 * on desktop, one on phones and tablets.
 */
export default function FaqSection() {
  return (
    <Section 
    tone="tint"
    id="faq"
     labelledBy="faq-title">
      {/* "<" is escaped so that nothing in the text can close the script tag early. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />

      <ScrollReveal>
        <SectionTitle id="faq-title" kicker="Questions" title="Quick FAQs" className="mb-8" />
      </ScrollReveal>

      <div className="grid gap-3 lg:grid-cols-2 lg:items-start lg:gap-4">
        {columns.map((column) => (
          <ScrollReveal as="ul" key={column[0].question} className="grid gap-3 lg:gap-4">
            {column.map((faq) => (
              <li key={faq.question}>
                <Disclosure title={faq.question}>
                  <p className="body-3">{faq.fees ? <FeesAnswer /> : faq.answer}</p>
                </Disclosure>
              </li>
            ))}
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
