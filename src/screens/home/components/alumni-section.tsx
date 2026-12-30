import type { ReactNode } from "react";
import Image from "next/image";
import { BankIcon } from "@phosphor-icons/react/dist/ssr/Bank";
import { BriefcaseIcon } from "@phosphor-icons/react/dist/ssr/Briefcase";
import { HandHeartIcon } from "@phosphor-icons/react/dist/ssr/HandHeart";
import { HandshakeIcon } from "@phosphor-icons/react/dist/ssr/Handshake";
import { cardCls } from "@/components/ui/card";
import { IconTile } from "@/components/ui/marks";
import ScrollReveal from "@/components/ui/scroll-reveal";
import Section from "@/components/ui/section";
import SectionTitle from "@/components/ui/section-title";
import { alumni } from "@/data/home";
import { photos } from "@/data/photos";

/** The picture for each use of the database, by the `icon` name it carries in data/home.ts. */
const icons: Record<string, ReactNode> = {
  hiring: <BriefcaseIcon size={20} />,
  secondment: <HandshakeIcon size={20} />,
  empowerment: <HandHeartIcon size={20} />,
  grants: <BankIcon size={20} />,
};

/**
 * "Why Our Alumni Database Matters (Jobs & Grants)": the one dark band of the page. What the
 * Academy uses its database of graduates for, then a photograph of the Nyashii Leather team across
 * the whole width. The team stands from edge to edge of it, so nobody may be cut off.
 *
 * On desktop the picture is never taller than the screen below the navigation bar. On a low screen
 * it first loses some of the wall above the heads (1.84 wide by 1 high is as far as that goes),
 * and then gets narrower.
 */
export default function AlumniSection() {
  const photo = photos.team;

  return (
    <Section
      tone="leather"
      id="alumni"
      labelledBy="alumni-title"
      innerClassName="grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-x-16 lg:gap-y-12"
    >
      <div>
        <ScrollReveal>
          <SectionTitle id="alumni-title" kicker={alumni.kicker} title={alumni.title} className="mb-6" />
        </ScrollReveal>
        <ScrollReveal as="p" className="title-1">
          {alumni.lead}
        </ScrollReveal>
        <ScrollReveal as="p" className="body-3 mt-3 text-muted">
          {alumni.intro}
        </ScrollReveal>
      </div>

      <ul className="grid gap-3">
        {alumni.items.map((item, i) => (
          <ScrollReveal
            as="li"
            key={item.text}
            delay={i * 80}
            className={`${cardCls({ padding: "sm", tone: "glass" })} flex items-center gap-4`}
          >
            <IconTile tone="glass">{icons[item.icon]}</IconTile>
            <p className="body-2">{item.text}</p>
          </ScrollReveal>
        ))}
      </ul>

      <ScrollReveal as="figure" className="grid w-full gap-2 [--room:calc(100svh-var(--header-h)-1rem)] lg:col-span-2 lg:mx-auto lg:max-w-[calc(var(--room)*1.84)]">
        <div className="aspect-[1280/792] w-full overflow-hidden rounded-3xl lg:max-h-(--room)">
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 1328px) 1200px, 100vw"
            className="size-full object-cover object-bottom"
          />
        </div>
        <figcaption className="caption-5 text-muted">{photo.caption}</figcaption>
      </ScrollReveal>
    </Section>
  );
}
