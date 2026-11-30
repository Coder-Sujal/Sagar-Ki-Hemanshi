import Hero from "./components/Hero";
import HaldiCard from "./components/haldi/HaldiCard";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Section from "./components/Section";
import { About, Footer, Gallery, Location } from "./components/Sections";
import SmoothScroll from "./components/SmoothScroll";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <LoadingScreen />
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Section id="ceremonies" eyebrow="Celebrations" title="Ceremonies" intro="Each ritual, a chapter of our story.">
          <HaldiCard />
        </Section>
        <Gallery />
        <Location />
        <About />
      </main>
      <Footer />
    </>
  );
}
