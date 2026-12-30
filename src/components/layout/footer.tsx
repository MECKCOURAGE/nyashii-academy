import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { WhatsappLogoIcon } from "@phosphor-icons/react/dist/ssr/WhatsappLogo";
import Button from "@/components/ui/button";
import SectionLink from "@/components/ui/section-link";
import { footerAcademyLinks, footerPolicyLinks, footerStoreLinks, site, socialLinks } from "@/data/site";
import type { NavLink } from "@/data/types";
import { LogoLockup } from "./logo";

const titleCls = "caption-3 text-tan";
/*
 * 20px of text with 6px above and below: lines sit 12px apart and each is easy to tap. The words
 * brighten on hover and an underline grows under them, not under the padding.
 */
const linkCls = "body-6 block py-1.5 text-paper/80 transition-colors duration-300 ease-weighted hover:text-paper";

/** A column of links. Links to another site (the store) open in a new tab. */
function FooterColumn({ title, links, external = false }: { title: string; links: NavLink[]; external?: boolean }) {
  return (
    <nav aria-label={title}>
      <p className={titleCls}>{title}</p>
      <ul className="mt-2.5 grid">
        {links.map((link) => (
          <li key={link.href}>
            {external ? (
              <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                <span className="link-underline">{link.label}</span>
              </a>
            ) : (
              <SectionLink href={link.href} className={linkCls}>
                <span className="link-underline">{link.label}</span>
              </SectionLink>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

/*
 * The Nyashii Leather store's footer, with the Academy's own links in it and without the store's
 * large faded wordmark: an espresso sheet with rounded top corners, pulled up over the end of the
 * page. The layout's <main> leaves exactly that much space (32px) under its last section.
 */
export default function Footer() {
  return (
    <footer className="on-dark relative z-10 -mt-8 rounded-t-4xl bg-espresso text-paper [--hairline:rgb(250_246_240/0.16)]">
      <div className="container-site pt-20 pb-10">
        <div className="grid gap-12 xl:grid-cols-[1fr_3fr] xl:gap-16">
          {/* The logo, the tagline and the button, one under the other on the same centre line. */}
          <div className="grid justify-items-center gap-5 self-start text-center">
            <LogoLockup className="h-24 text-tan" />
            <p className="heading-5 max-w-xs md:heading-4 xl:heading-5">Our limit is out of the question.</p>
            <Button href={site.contact.whatsappGreetingHref} variant="light" icon={<WhatsappLogoIcon />}>
              Chat on WhatsApp
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4">
            <FooterColumn title="Academy" links={footerAcademyLinks} />
            <FooterColumn title={site.parent} links={footerStoreLinks} external />
            <FooterColumn title="Terms and policies" links={footerPolicyLinks} external />
            <div>
              <p className={titleCls}>Contact</p>
              <address className="body-6 mt-4 text-paper/80 not-italic">
                {site.contact.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
                <a href={site.contact.emailHref} className={`${linkCls} mt-2.5 text-paper!`}>
                  <span className="link-underline">{site.contact.email}</span>
                </a>
                <a href={site.contact.phoneHref} className={`${linkCls} -mt-2 text-paper!`}>
                  <span className="link-underline">{site.contact.phone}</span>
                </a>
              </address>
            </div>
          </div>
        </div>

        <hr className="mt-16 border-hairline" />

        <ul className="mt-6.5 flex flex-wrap gap-x-6">
          {socialLinks.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkCls} inline-flex! items-center gap-1`}
              >
                <span className="link-underline">{s.label}</span>
                <ArrowUpRightIcon size={14} />
              </a>
            </li>
          ))}
        </ul>

        <div className="caption-5 mt-6 flex flex-col gap-2 text-paper/70 md:flex-row md:items-center md:justify-between">
          {/* The year is written out: reading the clock here would stop the page being built ahead of time. */}
          <p>
            &copy; 2026 {site.parent}. Operated by {site.operator}.
          </p>
          <p>{site.contact.hub}, Kubwa, Abuja.</p>
        </div>
      </div>
    </footer>
  );
}
