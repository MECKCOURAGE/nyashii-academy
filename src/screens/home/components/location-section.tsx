import { BedIcon } from "@phosphor-icons/react/dist/ssr/Bed";
import Button from "@/components/ui/button";
import { IconTile } from "@/components/ui/marks";
import ScrollReveal from "@/components/ui/scroll-reveal";
import Section from "@/components/ui/section";
import SectionTitle from "@/components/ui/section-title";
import { location } from "@/data/home";
import { site } from "@/data/site";
import NearbyRing from "./nearby-ring";

/**
 * "Location & Easy Access (Kubwa, Abuja)", all in one white card: the title, the factory's address
 * and the map button; beside them, on leather, the areas ten minutes away around the factory
 * (nearby-ring.tsx); and along the bottom where visitors from out of town can stay. On phones the
 * three parts follow one another.
 */
export default function LocationSection() {
  return (
    <Section tone="tint" id="location" labelledBy="location-title">
      <ScrollReveal className="grid gap-2 rounded-4xl bg-white p-2 lg:grid-cols-2 lg:gap-3 lg:p-3">
        <div className="flex flex-col items-start gap-8 p-4 py-6 md:p-8 lg:justify-between lg:p-10">
          <div className="grid gap-4">
            <SectionTitle id="location-title" kicker={location.kicker} title={location.title} />
            <p className="body-3 max-w-[460px]">{location.intro}</p>
          </div>

          <div className="grid w-full justify-items-start gap-5 border-t border-hairline pt-6">
            <div className="grid gap-1.5 md:pb-8 pb-0">
              <p className="caption-3 text-muted ">{site.contact.hub}</p>
              <address className="heading-6 not-italic">
                {site.contact.addressShort}
              </address>
            </div>
            <Button href={site.contact.mapHref} arrow="out">
              {location.mapLabel}
            </Button>
          </div>
        </div>

        <div className="on-dark grid content-center gap-6 rounded-3xl bg-leather px-4 pt-8 pb-10 text-white md:px-8 md:py-10">
          <h3 className="title-1 text-center">{location.nearbyLead}</h3>
          <NearbyRing />
        </div>

        <div className="flex items-start gap-4 rounded-3xl bg-tint-2 p-4 md:items-center md:px-8 md:py-6 lg:col-span-2">
          <IconTile tone="white">
            <BedIcon size={20} />
          </IconTile>
          <div className="grid gap-1">
            <h3 className="title-3">{location.stayQuestion}</h3>
            <p className="body-3">{location.stayAnswer}</p>
          </div>
        </div>
      </ScrollReveal>
    </Section>
  );
}
