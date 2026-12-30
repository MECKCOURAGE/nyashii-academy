import Link from "next/link";
import { Children, type ComponentProps, type ReactNode } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";

export type ButtonVariant =
  /** Espresso pill, white words, tan badge. The page's main action. */
  | "primary"
  /** White pill with an outline, leather badge. A second action beside a primary one, or alone in a card. */
  | "secondary"
  /** Words only; a soft background fades in behind them on hover. The quietest action. */
  | "quiet"
  /** Paper pill, espresso badge; turns tan on hover. For dark backgrounds (the footer). */
  | "light";

export type ButtonSize =
  /** 48px tall. The header and tight rows. */
  | "sm"
  /** 52px tall. The default. */
  | "md"
  /** 64px tall, slightly larger words. The one main action at the end of a form. */
  | "lg";

export type ButtonArrow =
  /** Points right: go on to the next step. What a filled button shows unless told otherwise. */
  | "forward"
  /** Points up and right: the link leaves this site. */
  | "out"
  /** No badge at all: the words alone, with the same space on both sides. */
  | "none";

type FilledVariant = Exclude<ButtonVariant, "quiet">;

/*
 * Every button is a pill at least 48px tall, so it is easy to hit with a thumb, and its words
 * are small capitals (`button-caps`). On a narrow phone a long label may run to two lines, so
 * the button never leaves the screen. Pressing a button shrinks it a little, on any device.
 */
const base =
  "group/btn button-caps inline-flex cursor-pointer items-center rounded-full border whitespace-nowrap transition-[background-color,border-color,color,box-shadow,scale] duration-300 ease-weighted active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45 max-[479.98px]:whitespace-normal";

const variants: Record<ButtonVariant, string> = {
  // On hover every button does one thing: its background fades to another brown, as in the navbar.
  primary:
    "border-transparent bg-leather text-white shadow-[0_1px_2px_rgb(42_27_14/0.25)] hover:bg-espresso active:bg-leather active:shadow-none",
  secondary: "border-leather/30 bg-white text-leather hover:border-leather hover:bg-tint-3 active:bg-tint-3",
  quiet: "border-transparent text-leather hover:bg-leather/10 focus-visible:bg-leather/10 active:bg-leather/15",
  light: "border-transparent bg-paper text-leather hover:bg-tan hover:text-espresso active:bg-tan",
};

/** The badge's colours: always a brown that stands out from the pill it sits in. */
const badgeTones: Record<FilledVariant, string> = {
  primary: "bg-white text-espresso",
  secondary: "bg-leather text-white",
  light: "bg-espresso text-tan",
};

/*
 * A button with a badge: more space before the words than after the badge, and just enough
 * above and below the badge to reach the button's height (badge + padding + 1px borders).
 */
const badgeSizes: Record<ButtonSize, { button: string; badge: string }> = {
  sm: { button: "min-h-12 gap-3 py-1.5 pr-2 pl-4.5", badge: "size-8.5 [&_svg]:size-4.5" },
  md: { button: "min-h-13 gap-4 py-1.5 pr-3 pl-5", badge: "size-9.5 [&_svg]:size-5" },
  lg: { button: "min-h-16 gap-5 py-2 pr-3.5 pl-7 min-[480px]:text-[0.875rem]", badge: "size-11.5 [&_svg]:size-5.5" },
};

/** A button without a badge: the same space on both sides of the words. */
const plainSizes: Record<ButtonSize, string> = {
  sm: "min-h-12 px-5 py-3 max-[479.98px]:px-4",
  md: "min-h-13 px-7 py-3 max-[359.98px]:px-5",
  lg: "min-h-16 px-9 py-4 min-[480px]:text-[0.875rem] max-[479.98px]:px-7 max-[359.98px]:px-5",
};

/** The quiet button beside a large primary one: as tall on wide screens, narrower, and 48px on phones. */
const quietLarge = "min-h-16 px-4 py-4 max-[479.98px]:min-h-12 max-[479.98px]:py-3";

/*
 * The round badge at the end of a filled button. It holds two copies of one icon: one in the
 * middle and one waiting just above, out of sight. When the button is hovered, focused with the
 * keyboard or pressed, the first drops out of the bottom while the second drops in (300ms).
 * With "reduce motion" on they swap at once, so nothing is seen to move.
 */
function Badge({ icon, tone, size }: { icon: ReactNode; tone: FilledVariant; size: ButtonSize }) {
  const layer =
    "absolute inset-0 grid place-items-center transition-[translate] duration-300 motion-reduce:transition-none";
  return (
    <span
      data-badge=""
      aria-hidden="true"
      className={`relative isolate shrink-0 overflow-hidden rounded-full transition-colors duration-300 ease-weighted ${badgeSizes[size].badge} ${badgeTones[tone]}`}
    >
      <span
        className={`${layer} -translate-y-full group-hover/btn:translate-y-0 group-focus-visible/btn:translate-y-0 group-active/btn:translate-y-0`}
      >
        {icon}
      </span>
      <span
        className={`${layer} group-hover/btn:translate-y-full group-focus-visible/btn:translate-y-full group-active/btn:translate-y-full`}
      >
        {icon}
      </span>
    </span>
  );
}

const EXTERNAL = /^(https?:)?\/\//;

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** The arrow in the badge of a filled button. Defaults to "forward". A quiet button has no badge. */
  arrow?: ButtonArrow;
  /** An icon to show in the badge instead of an arrow: a magnifying glass on a search button. */
  icon?: ReactNode;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = CommonProps & {
  /** Internal paths render a next/link; http(s) URLs open in a new tab. */
  href: string;
} & Omit<ComponentProps<"a">, keyof CommonProps | "href">;

type ButtonAsButton = CommonProps & {
  href?: undefined;
} & Omit<ComponentProps<"button">, keyof CommonProps>;

export type ButtonProps = ButtonAsLink | ButtonAsButton;

/** A button's classes and what goes inside it: the words, then the badge. */
function look({
  variant = "primary",
  size = "md",
  arrow = "forward",
  icon,
  fullWidth = false,
  className = "",
  children,
}: CommonProps) {
  const badgeIcon =
    variant === "quiet"
      ? null
      : (icon ?? (arrow === "forward" ? <ArrowRightIcon /> : arrow === "out" ? <ArrowUpRightIcon /> : null));

  const sizeCls = badgeIcon
    ? badgeSizes[size].button
    : variant === "quiet" && size === "lg"
      ? quietLarge
      : plainSizes[size];

  const cls = [base, variants[variant], sizeCls, fullWidth ? "w-full" : "", className].filter(Boolean).join(" ");

  // Plain words get an element of their own.
  const content = (
    <>
      {/* The words take whatever width is left, centred: this matters when a button is stretched. */}
      <span className="flex grow items-center justify-center gap-2 text-center [&>svg]:shrink-0">
        {Children.map(children, (child) => (typeof child === "string" ? <span>{child}</span> : child))}
      </span>
      {badgeIcon && variant !== "quiet" && <Badge icon={badgeIcon} tone={variant} size={size} />}
    </>
  );

  return { cls, content };
}


export default function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant, size, arrow, icon, fullWidth, className, children, href, ...anchorProps } = props;
    const { cls, content } = look({ variant, size, arrow, icon, fullWidth, className, children });
    if (EXTERNAL.test(href)) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...anchorProps}>
          {content}
        </a>
      );
    }
    // A link to a place on the page being read is a plain link, so smooth scrolling handles it.
    if (href.startsWith("#")) {
      return (
        <a href={href} className={cls} {...anchorProps}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} {...anchorProps}>
        {content}
      </Link>
    );
  }

  const { variant, size, arrow, icon, fullWidth, className, children, type = "button", ...buttonProps } = props;
  const { cls, content } = look({ variant, size, arrow, icon, fullWidth, className, children });
  return (
    <button type={type} className={cls} {...buttonProps}>
      {content}
    </button>
  );
}
