import type { ReactNode } from "react";
import { SealCheckIcon } from "@phosphor-icons/react/dist/ssr/SealCheck";
import Card from "@/components/ui/card";
import { Badge } from "@/components/ui/marks";
import { Kicker } from "@/components/ui/section-title";
import type { Graduate } from "@/data/types";
import { verify } from "@/data/verify";
import { initialsOf } from "@/lib/format";
import CopyButton from "./copy-button";

const { labels } = verify;

/**
 * A verified graduate's certificate: the badge, their name, the class they attended, its dates
 * and the Certificate ID. This is everything the public page shows. Phone numbers, emails, home
 * addresses and payment details are never part of a graduate's record (data/graduates.ts).
 *
 * The sample records have no photographs, so the graduate's initials stand in for one.
 */
export default function CertificateCard({ graduate }: { graduate: Graduate }) {
  const facts: { label: string; value: ReactNode }[] = [
    { label: labels.classAttended, value: graduate.classLabel },
    { label: labels.start, value: graduate.start },
    { label: labels.end, value: graduate.end },
    {
      label: labels.id,
      value: (
        <>
          <span className="wrap-anywhere">{graduate.id}</span> <CopyButton text={graduate.id} />
        </>
      ),
    },
  ];

  return (
    <Card as="article" className="grid animate-enter gap-6">
      <Badge>
        <SealCheckIcon size={20} weight="fill" />
        {verify.badge}
      </Badge>

      <div className="flex flex-wrap items-center gap-6">
        <figure className="grid justify-items-start gap-1.5">
          <span aria-hidden="true" className="heading-4 grid size-18 place-items-center rounded-2xl bg-tint-3">
            {initialsOf(graduate.name)}
          </span>
        </figure>
        <div className="grid gap-1">
          <Kicker>{labels.name}</Kicker>
          <h1 className="heading-4 md:heading-3">{graduate.name}</h1>
        </div>
      </div>

      <dl className="grid gap-2 min-[560px]:grid-cols-2">
        {facts.map((fact) => (
          <div key={fact.label} className="grid content-start gap-1 rounded-2xl bg-tint-1 p-4">
            <dt className="caption-3 text-muted">{fact.label}</dt>
            <dd className="body-1">{fact.value}</dd>
          </div>
        ))}
      </dl>

      <p className="caption-2 text-muted">{verify.trainedAt}</p>
    </Card>
  );
}
