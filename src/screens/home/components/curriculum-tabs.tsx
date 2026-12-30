"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";
import type { ClassKey } from "@/data/types";
import { useScrollTo } from "@/hooks/use-scroll-to";

/** The end of an address that opens a class: /#class-advanced. */
const CLASS_HASH_PREFIX = "#class-";

export type CurriculumItem = {
  key: ClassKey;
  /** What the class's tab says: its level, name and fee. */
  tab: ReactNode;
  /** The class's curriculum. */
  panel: ReactNode;
};

function subscribeToAddress(onChange: () => void) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

/** The class named at the end of the address ("/#class-advanced" gives "advanced"), if any. */
function classInAddress(): string | null {
  const { hash } = window.location;
  return hash.startsWith(CLASS_HASH_PREFIX) ? hash.slice(CLASS_HASH_PREFIX.length) : null;
}

/**
 * The curriculum's four classes as tabs: one class shows at a time. The arrow keys, Home and End
 * move between the tabs, as tabs do everywhere.
 *
 * Which class shows: the one whose tab was last chosen; failing that the one named in the
 * address, for a link from another page; failing that the first.
 */
export default function CurriculumTabs({ items }: { items: CurriculumItem[] }) {
  const scrollTo = useScrollTo();
  const ref = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState<ClassKey | null>(null);

  const named = useSyncExternalStore(subscribeToAddress, classInAddress, () => null);
  const fromAddress = items.find((item) => item.key === named)?.key ?? null;
  const selected = picked ?? fromAddress ?? items[0].key;

  // Arriving from another page with a class in the address: bring the curriculum into view.
  useEffect(() => {
    const section = ref.current?.closest("section");
    if (!fromAddress || !section) return;
    scrollTo(section, { immediate: true });
  }, [fromAddress, scrollTo]);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, i: number) {
    const moves: Record<string, number> = {
      ArrowRight: i + 1,
      ArrowDown: i + 1,
      ArrowLeft: i - 1,
      ArrowUp: i - 1,
      Home: 0,
      End: items.length - 1,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const index = (next + items.length) % items.length;
    setPicked(items[index].key);
    (event.currentTarget.parentElement?.children[index] as HTMLElement | undefined)?.focus();
  }

  return (
    <div ref={ref}>
      <div
        role="tablist"
        aria-label="Classes"
        className="mb-4 grid grid-cols-2 gap-2 rounded-3xl border border-hairline bg-white p-2 md:grid-cols-4"
      >
        {items.map((item, i) => {
          const on = item.key === selected;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              id={`tab-${item.key}`}
              aria-controls={`panel-${item.key}`}
              aria-selected={on}
              tabIndex={on ? 0 : -1}
              onClick={() => setPicked(item.key)}
              onKeyDown={(event) => onKeyDown(event, i)}
              className={`grid min-h-12 cursor-pointer content-start justify-items-start gap-0.5 rounded-2xl border px-3 py-3 text-left transition-[background-color,border-color,color,box-shadow,scale] duration-300 ease-weighted active:scale-[0.98] sm:px-4 ${
                on ? "border-leather bg-leather text-white shadow-[0_8px_18px_-8px_rgb(42_27_14/0.6)]"
                  : "border-hairline hover:bg-tint-2"
              }`}
            >
              {item.tab}
            </button>
          );
        })}
      </div>

      {items.map((item) => (
        <div
          key={item.key}
          role="tabpanel"
          id={`panel-${item.key}`}
          aria-labelledby={`tab-${item.key}`}
          tabIndex={0}
          hidden={item.key !== selected}
          // A class fades in each time it is chosen.
          className="animate-fade rounded-3xl "
        >
          {item.panel}
        </div>
      ))}
    </div>
  );
}
