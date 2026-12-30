import { LogoMark } from "@/components/layout/logo";
import PageLogo from "@/components/layout/page-logo";
import Button from "@/components/ui/button";
import { Kicker } from "@/components/ui/section-title";
import { VERIFY_HREF } from "@/data/site";
import { verify } from "@/data/verify";

/** Shown for any address that doesn't exist. */
export default function NotFound() {
  return (
    <>
      <PageLogo />
    <section className="container-site flex min-h-[70vh] flex-col items-start justify-center py-24">
      <LogoMark className="h-16 text-tan" />
      <Kicker className="mt-8">Page not found</Kicker>
      <h1 className="heading-4 mt-4 max-w-[680px] md:heading-3 lg:heading-2">We could not find that page</h1>
      <p className="body-3 mt-4 max-w-[680px] text-muted">
        The page you were looking for has moved or no longer exists.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <Button href="/">Back to the Academy</Button>
        <Button href={VERIFY_HREF} variant="quiet">
          {verify.title}
        </Button>
      </div>
    </section>
    </>
  );
}
