import ScrollReveal from "@/components/ui/scroll-reveal";
import Section from "@/components/ui/section";
import SectionTitle from "@/components/ui/section-title";
import VideoPlayer from "@/components/ui/video-player";
import { showingFilm, showingText } from "@/data/videos";

/** The last section before the footer: a few words on the left, a widescreen film on the right. On phones the words come first. */
export default function ShowingSection() {
  return (
    <Section labelledBy="showing-title">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.35fr)] lg:gap-16">
        <ScrollReveal>
          <SectionTitle
            id="showing-title"
            kicker={showingText.kicker}
            title={showingText.title}
            text={showingText.text}
          />
        </ScrollReveal>
        <ScrollReveal>
          <VideoPlayer
            film={showingFilm}
            sizes="(min-width: 1280px) 720px, (min-width: 1024px) 58vw, 100vw"
            className="aspect-video rounded-2xl md:rounded-3xl"
          />
        </ScrollReveal>
      </div>
    </Section>
  );
}
