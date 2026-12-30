import PageLogo from "@/components/layout/page-logo";
import HomeHero from "./components/home-hero";
import FilmSection from "./components/film-section";
import CurriculumSection from "./components/curriculum-section";
import JoiningSection from "./components/joining-section";
import LocationSection from "./components/location-section";
import AlumniSection from "./components/alumni-section";
import FaqSection from "./components/faq-section";
import ShowingSection from "./components/showing-section";
import BuyBar from "./components/buy-bar";

/*
 * The home page, top to bottom: the hero, a widescreen film, the curriculum of the four
 * classes, how registering works beside what every student gets, where the factory is, what the
 * alumni database is for, the questions, and an upright film beside a few words (the footer comes
 * from the layout). On phones a Register bar stays at the bottom of the screen in between.
 */
export default function Home() {
  return (
    <>
      <PageLogo current />

      <HomeHero />

      <FilmSection />

      <CurriculumSection />

      <JoiningSection />

      <LocationSection />

      <AlumniSection />

      <FaqSection />

      <ShowingSection />

      <BuyBar />
    </>
  );
}
