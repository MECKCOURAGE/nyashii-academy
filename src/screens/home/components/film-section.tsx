import ScrollFilm from "@/components/ui/scroll-film";
import VideoPlayer from "@/components/ui/video-player";
import { mainFilm } from "@/data/videos";

/**
 * The film under the hero, from one edge of the screen to the other. The frame has the film's own
 * widescreen shape, with rounded corners. On desktop it is
 * never taller than the screen: there the film loses a little of its top.
 * It grows, drifts and fades with the scroll (scroll-film.tsx).
 */
export default function FilmSection() {
  return (
    <section aria-label="Nyashii Leather on film" className="py-12 lg:py-20">
      <ScrollFilm>
        <VideoPlayer 
          film={mainFilm}
          cover
          sizes="100vw"
          className="aspect-video w-full rounded-4xl md:rounded-[4rem] lg:max-h-svh"
        />
      </ScrollFilm>
    </section>
  );
}
