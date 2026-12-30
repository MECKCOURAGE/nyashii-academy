import type { ComponentProps } from "react";

/**
 * A link inside a sentence (an email address, a phone number). It is bolder and darker than the
 * words around it, and a soft background fades in behind it on hover. The padding
 * above and below makes it easier to tap without moving the line of text.
 *
 *   <TextLink href={site.contact.emailHref}>{site.contact.email}</TextLink>
 */
export default function TextLink({ className = "", children, ...props }: ComponentProps<"a">) {
  return (
    <a className={`-mx-1.5 inline-block rounded-lg px-1.5 py-1.5 font-semibold text-leather transition-colors duration-300 ease-weighted hover:bg-leather/10 ${className}`} {...props}>
      {children}
    </a>
  );
}
