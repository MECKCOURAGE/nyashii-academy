"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr/MagnifyingGlass";
import { SealCheckIcon } from "@phosphor-icons/react/dist/ssr/SealCheck";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr/WarningCircle";
import Button from "@/components/ui/button";
import Card, { cardCls } from "@/components/ui/card";
import { IconTile } from "@/components/ui/marks";
import type { GraduateSearch } from "@/data/graduates";
import { graduateHref, site } from "@/data/site";
import type { Graduate } from "@/data/types";
import { verify } from "@/data/verify";
import { useAddressQuery } from "@/hooks/use-address-query";
import { useScrollTo } from "@/hooks/use-scroll-to";
import { isSearchable, searchCertificates } from "@/lib/certificate-search";
import { initialsOf } from "@/lib/format";

/** The answer to a search, with the words it was the answer to. */
type Answer = { asked: string; search: GraduateSearch };

/** The header, the gap under the panel and one result: what must fit on the screen beside the panel. */
const RESULT_ROOM = 260;

const chipCls =
  "body-5 inline-flex min-h-10 cursor-pointer items-center rounded-full border border-hairline bg-white px-4 py-2 transition-[background-color,scale] duration-300 ease-weighted hover:bg-tint-2 active:scale-[0.98]";

/** A grey stand-in for a result while the search is on its way. */
function ResultSkeleton() {
  return (
    <div className={`flex items-center gap-4 ${cardCls()}`}>
      <span className="size-12 shrink-0 animate-pulse-soft rounded-full bg-tint-3" />
      <div className="grid flex-1 gap-2">
        <span className="block h-4 animate-pulse-soft rounded-lg bg-tint-3" />
        <span className="block h-4 w-[70%] animate-pulse-soft rounded-lg bg-tint-3" />
      </div>
    </div>
  );
}

/** One graduate in the results: a link to their certificate page. */
function ResultLink({ graduate }: { graduate: Graduate }) {
  return (
    <Link
      href={graduateHref(graduate.id)}
      className={`flex items-center gap-4 transition-[background-color,translate,scale] duration-300 ease-weighted hover:-translate-y-0.5 hover:bg-tint-1 active:scale-[0.98] motion-reduce:hover:translate-y-0 ${cardCls()}`}
    >
      <span aria-hidden="true" className="body-4 grid size-12 shrink-0 place-items-center rounded-full bg-tint-3">
        {initialsOf(graduate.name)}
      </span>
      <span className="grid min-w-0 flex-1 gap-0.5">
        <strong className="title-3 justify-self-start">{graduate.name}</strong>
        <span className="caption-2 text-muted">
          {graduate.classLabel}, {graduate.start} to {graduate.end}
        </span>
        <span className="caption-3">{graduate.id}</span>
      </span>
      <span className="button-sm inline-flex shrink-0 items-center gap-1 text-success">
        <SealCheckIcon size={20} weight="fill" />
        <span className="max-[479.98px]:sr-only">{verify.view}</span>
        <ArrowRightIcon size={16} />
      </span>
    </Link>
  );
}

/**
 * The certificate search: a box for a Certificate ID or a name, and under it what the search
 * finds. A search scrolls down to its
 * results, which are below the two cards.
 *
 * What is being searched for lives in the address (/verify?q=Okafor), so a search can be shared
 * as a link and coming back from a graduate's page returns to the same results.
 *
 * The box keeps its own text (it is not driven from here), so anything typed while the page is
 * still loading is kept. Sent before the page is ready, the form still works: the browser opens
 * /verify?q=… itself.
 */
export default function VerifySearch() {
  const [query, setQuery] = useAddressQuery();
  const asked = query?.trim() ?? "";
  const input = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const scrollTo = useScrollTo();
  /** Has the visitor searched from this page, or did they arrive by a link to a search? */
  const searchedHere = useRef(false);
  const [tooShort, setTooShort] = useState(false);
  const [answer, setAnswer] = useState<Answer | null>(null);

  // Arriving by a link to a search: show its words in the box, unless something is typed already.
  useEffect(() => {
    if (input.current && asked && !input.current.value) input.current.value = asked;
  }, [asked]);

  // Look up whatever the address asks for. An answer that arrives late, for words that have
  // since been replaced, is dropped.
  useEffect(() => {
    if (!isSearchable(asked)) return;
    let wanted = true;
    searchCertificates(asked).then((search) => {
      if (wanted) setAnswer({ asked, search });
    });
    return () => {
      wanted = false;
    };
  }, [asked]);

  // Bring the results into view: together with the panel where both fit, or else on their own (a
  // phone). Someone coming back to the page keeps the place they were at.
  useEffect(() => {
    if (!panel.current || !results.current || !isSearchable(asked)) return;
    const bothFit = panel.current.offsetHeight + RESULT_ROOM < window.innerHeight;
    const target = bothFit ? panel.current : results.current;
    if (searchedHere.current) scrollTo(target);
    else if (window.scrollY < 1) scrollTo(target, { immediate: true });
  }, [asked, scrollTo]);

  const searchable = isSearchable(asked);
  const found = searchable && answer?.asked === asked ? answer.search : null;
  const loading = searchable && !found;
  // Nothing worth searching for: the button was pressed on an empty box, or the address says so.
  const invalid = tooShort || (query !== null && !searchable) || found?.kind === "invalid";

  /** Puts the words in the box and in the address, which starts the search. */
  function search(words: string) {
    const clean = words.trim().replace(/\s+/g, " ");
    if (input.current) input.current.value = clean;
    if (!isSearchable(clean)) {
      setTooShort(true);
      input.current?.focus();
      return;
    }
    setTooShort(false);
    searchedHere.current = true;
    setQuery(clean);
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    search(input.current?.value ?? "");
  }

  return (
    <>
      <div
        ref={panel}
        id="search"
        className={`animate-enter [--enter-delay:360ms] ${cardCls()}`}
      >
        <form role="search" noValidate onSubmit={onSubmit} className="grid gap-6">
          <div className="grid gap-2">
            <h2 className="heading-5">{verify.search.title}</h2>
            <p className="body-3 max-w-[600px] text-muted">{verify.search.text}</p>
          </div>

          <div className="grid gap-2">
            <label htmlFor="q" className="title-4">
              {verify.inputLabel}
            </label>
            <div className="grid gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
              <input
                ref={input}
                id="q"
                name="q"
                type="search"
                onInput={() => setTooShort(false)}
                placeholder={verify.placeholder}
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                aria-invalid={invalid || undefined}
                aria-describedby={invalid ? "q-error" : undefined}
                className={`body-3 min-h-13 w-full rounded-full border px-5 py-3 transition-colors duration-300 ease-weighted placeholder:text-sand ${
                  invalid ? "border-danger bg-danger-tint" : "border-hairline bg-white hover:border-sand"
                }`}
              />
              <Button type="submit" icon={<MagnifyingGlassIcon />}>
                {verify.button}
              </Button>
            </div>
            <p id="q-error" role="alert" className="caption-1 text-danger empty:hidden">
              {invalid ? verify.invalid : null}
            </p>

            {site.sampleData && (
              <p className="mt-1 flex flex-wrap items-center gap-2">
                <span className="caption-2 text-muted">{verify.samplesLead}</span>
                {verify.samples.map((sample) => (
                  <button key={sample.query} type="button" onClick={() => search(sample.query)} className={chipCls}>
                    {sample.label}
                  </button>
                ))}
              </p>
            )}
          </div>
        </form>
      </div>

      <div ref={results} aria-live="polite" aria-busy={loading} className="empty:-mt-6">
        {loading ? (
          <div aria-hidden="true" className="grid gap-2">
            <ResultSkeleton />
            <ResultSkeleton />
          </div>
        ) : found && found.results.length > 0 ? (
          <div className="grid animate-fade gap-2">
            <p className="caption-1 text-muted">{verify.found(found.results.length)}</p>
            <ul className="grid gap-2">
              {found.results.map((graduate) => (
                <li key={graduate.id}>
                  <ResultLink graduate={graduate} />
                </li>
              ))}
            </ul>
          </div>
        ) : found && found.kind !== "invalid" ? (
          <Card className="grid animate-fade justify-items-start gap-4">
            <IconTile tone="alert">
              <WarningCircleIcon size={20} />
            </IconTile>
            <h2 className="heading-6">{verify.none.title}</h2>
            <p className="body-3">
              Nothing matches <strong className="wrap-anywhere">{found.query}</strong>. {verify.none.text}
            </p>
          </Card>
        ) : null}
      </div>
    </>
  );
}
