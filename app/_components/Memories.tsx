import { getDictionary } from "../_data/dictionary";
import { memories } from "../_data/wedding";
import styles from "./Memories.module.css";
import MemoryStack from "./MemoryStack";
import SectionHead from "./SectionHead";

export default async function Memories() {
  const t = await getDictionary();
  const m = t.memories;
  // Photos and their words are paired by position; a photo without words is left out.
  const photos = memories.flatMap((image, i) => (m.items[i] ? [{ image, ...m.items[i] }] : []));

  return (
    <section className="sec" id="memories" aria-labelledby="memories-title">
      <SectionHead id="memories-title" eyebrow={m.eyebrow} title={m.title} sub={m.sub} className={styles.head} />
      <MemoryStack
        photos={photos}
        aria={m.aria}
        previous={m.previous}
        next={m.next}
        counter={m.counter}
        locale={t.locale}
      />
    </section>
  );
}
