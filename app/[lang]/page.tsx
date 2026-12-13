import Backdrop from "../_components/Backdrop";
import Blessings from "../_components/Blessings";
import Contact from "../_components/Contact";
import Cover from "../_components/Cover";
import Events from "../_components/Events";
import Extras from "../_components/Extras";
import Family from "../_components/Family";
import Footer from "../_components/Footer";
import Hero from "../_components/Hero";
import { IconSprite } from "../_components/Icon";
import LangSwitch from "../_components/LangSwitch";
import Memories from "../_components/Memories";
import { MusicButton, MusicProvider } from "../_components/Music";
import Navigation from "../_components/Navigation";
import Petals from "../_components/Petals";
import RevealObserver from "../_components/RevealObserver";
import Saptapadi from "../_components/Saptapadi";
import SaveTheDate from "../_components/SaveTheDate";
import Sisters from "../_components/Sisters";
import Tahuko from "../_components/Tahuko";
import Venue from "../_components/Venue";
import WeddingDay from "../_components/WeddingDay";
import Welcome from "../_components/Welcome";
import { getDictionary } from "../_data/dictionary";
import { nav, song } from "../_data/wedding";
import { localePath } from "../_lib/locale";
import styles from "./page.module.css";

export default async function Home() {
  const t = await getDictionary();

  return (
    <MusicProvider song={song}>
      <IconSprite />
      <Backdrop />
      <Petals />

      <div className={styles.site}>
        <main>
          <Cover />
          <Hero />
          <Welcome />
          <Family />
          <Sisters />
          <Tahuko />
          <SaveTheDate />
          <Events />
          <WeddingDay />
          <Saptapadi />
          <Memories />
          <Venue />
          <Contact />
          <Blessings />
          <Extras />
        </main>
        <Footer />
      </div>

      <Navigation
        items={nav.map((item) => ({ ...item, ...t.nav.items[item.id] }))}
        sideAria={t.nav.sideAria}
        dockAria={t.nav.dockAria}
      />
      <LangSwitch
        href={localePath[t.switcher.to]}
        locale={t.switcher.to}
        label={t.switcher.label}
        aria={t.switcher.aria}
      />
      <MusicButton playLabel={t.music.fabPlay} pauseLabel={t.music.fabPause} />
      <RevealObserver />
    </MusicProvider>
  );
}
