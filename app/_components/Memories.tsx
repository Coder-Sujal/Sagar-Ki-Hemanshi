import { getDictionary } from "../_data/dictionary";
import { getMemories } from "../_lib/memories";
import styles from "./Memories.module.css";
import MemoryStack from "./MemoryStack";
import SectionHead from "./SectionHead";

/** The couple's photos, listed in a manifest in S3 (app/_lib/memories.ts). No photos, no section. */
export default async function Memories() {
  const [t, list] = await Promise.all([getDictionary(), getMemories()]);
  const m = t.memories;
  if (list.length === 0) return null;

  const photos = list.map(({ src, width, height, alt, caption }) => ({
    src,
    width,
    height,
    alt: alt?.[t.locale] ?? m.alt,
    caption: caption?.[t.locale],
  }));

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
