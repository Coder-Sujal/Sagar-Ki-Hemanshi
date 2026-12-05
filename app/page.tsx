import Backdrop from "./_components/Backdrop";
import Cover from "./_components/Cover";
import Events from "./_components/Events";
import Extras from "./_components/Extras";
import Footer from "./_components/Footer";
import Hero from "./_components/Hero";
import { IconSprite } from "./_components/Icon";
import { MusicButton, MusicProvider } from "./_components/Music";
import Navigation from "./_components/Navigation";
import Petals from "./_components/Petals";
import RevealObserver from "./_components/RevealObserver";
import Rsvp from "./_components/Rsvp";
import Saptapadi from "./_components/Saptapadi";
import SaveTheDate from "./_components/SaveTheDate";
import Story from "./_components/Story";
import Venue from "./_components/Venue";
import WeddingDay from "./_components/WeddingDay";
import Welcome from "./_components/Welcome";
import styles from "./page.module.css";

export default function Home() {
  return (
    <MusicProvider>
      <IconSprite />
      <Backdrop />
      <Petals />

      <div className={styles.site}>
        <main>
          <Cover />
          <Hero />
          <Welcome />
          <SaveTheDate />
          <Events />
          <WeddingDay />
          <Saptapadi />
          <Story />
          <Venue />
          <Rsvp />
          <Extras />
        </main>
        <Footer />
      </div>

      <Navigation />
      <MusicButton />
      <RevealObserver />
    </MusicProvider>
  );
}
