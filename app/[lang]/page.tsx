import Backdrop from "../_components/Backdrop";
import Cover from "../_components/Cover";
import Events from "../_components/Events";
import Extras from "../_components/Extras";
import Footer from "../_components/Footer";
import Hero from "../_components/Hero";
import { IconSprite } from "../_components/Icon";
import LangSwitch from "../_components/LangSwitch";
import { MusicButton, MusicProvider } from "../_components/Music";
import Navigation from "../_components/Navigation";
import Petals from "../_components/Petals";
import RevealObserver from "../_components/RevealObserver";
import Saptapadi from "../_components/Saptapadi";
import SaveTheDate from "../_components/SaveTheDate";
import Story from "../_components/Story";
import Venue from "../_components/Venue";
import WeddingDay from "../_components/WeddingDay";
import Welcome from "../_components/Welcome";
import { getDictionary } from "../_data/dictionary";
import { nav } from "../_data/wedding";
import { localePath } from "../_lib/locale";
import styles from "./page.module.css";

export default async function Home() {
  const t = await getDictionary();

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
