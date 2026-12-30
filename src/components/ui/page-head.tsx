import { Kicker } from "./section-title";

/**
 * The top of an inner page (Register, Verify): the small label, the page's heading and its
 * opening line, rising into place one after another.
 *
 * `className` goes on the content column, e.g. "max-w-[880px]" for a page with a narrow column.
 */
export default function PageHead({
  kicker,
  title,
  lead,
  className = "",
}: {
  kicker?: string;
  title: string;
  lead: string;
  className?: string;
}) {
  return (
    <section className="pt-10 pb-8">
      <div className={`container-site grid gap-2 ${className}`}>
        {kicker && <Kicker className="animate-enter">{kicker}</Kicker>}
        <h1 className="heading-4 animate-enter [--enter-delay:80ms] md:heading-3">{title}</h1>
        <p className="body-3 max-w-full animate-enter text-muted [--enter-delay:160ms]">{lead}</p>
      </div>
    </section>
  );
}
