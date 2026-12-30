/*
 * The Nyashii logo. Its shapes come from the brand's own logo files (public/brand/*.png), used
 * as masks over a block of the current text colour, so the logo takes whatever colour the text
 * around it has.
 */

const maskCls = "block bg-current";

/** The monogram on its own. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`${maskCls} aspect-[463/571] [mask:url(/brand/mark.png)_center/contain_no-repeat] ${className}`}
    />
  );
}

/** The word "Nyashii" on its own. */
export function LogoWordmark({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`${maskCls} aspect-[623/186] [mask:url(/brand/wordmark.png)_center/contain_no-repeat] ${className}`}
    />
  );
}

/** Monogram above the wordmark, for the footer. */
export function LogoLockup({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`${maskCls} aspect-[623/790] [mask:url(/brand/lockup.png)_center/contain_no-repeat] ${className}`}
    />
  );
}

/**
 * The header's logo: the wordmark, then "Leather Academy" in small type. On the narrowest phones
 * (under 375px) the two stack, so the bar still fits the screen with its margins.
 */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 max-[374.98px]:flex-col max-[374.98px]:items-start max-[374.98px]:gap-1 ${className}`}
    >
      <LogoWordmark className="h-4 -mt-1" />
      <span className="title-5 whitespace-nowrap">Leather Academy</span>
    </span>
  );
}
