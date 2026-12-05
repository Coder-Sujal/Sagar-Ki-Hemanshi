import type { Locale } from "../_lib/locale";
import type { CelebrationId, FaqIcon, NavId, PaletteId, TimelineIcon } from "./wedding";

/** Every word on the invitation, in one language. app/_data/en.ts and gu.ts each fill it in. */
export type Dictionary = {
  locale: Locale;
  /** The link to the other language. */
  switcher: { to: Locale; label: string; aria: string };
  meta: { title: string; description: string; ogTitle: string; ogDescription: string };

  couple: { groom: string; bride: string };
  date: {
    /** e.g. 16 · 02 · 2027 */
    short: string;
    weekday: string;
    day: string;
    month: string;
    year: string;
    city: string;
  };

  cover: {
    aria: string;
    ganesha: string;
    invocation: string;
    eyebrow: string;
    title: string;
    to: string;
    cardTitle: string;
    sealAria: string;
    tap: string;
    opened: string;
  };
  hero: { eyebrow: string; alt: string };
  welcome: {
    aria: string;
    shubh: string;
    blessing: string;
    parents: Record<"groom" | "bride", { father: string; mother: string; role: string }>;
    request: string;
    countdownCaption: string;
    countdownAria: string;
    units: { d: string; h: string; m: string; s: string };
  };
  music: {
    eyebrow: string;
    track: string;
    shuffle: string;
    previous: string;
    play: string;
    pause: string;
    next: string;
    repeat: string;
    fabPlay: string;
    fabPause: string;
  };
  saveTheDate: {
    eyebrow: string;
    title: string;
    /** Sunday first. */
    weekdays: string[];
    weddingDayNote: string;
    addToCalendar: string;
    calendarTitle: string;
    calendarDetails: string;
  };
  events: {
    eyebrow: string;
    title: string;
    sub: string;
    chipsAria: string;
    viewLocation: string;
    /** Day chips: label and the index of that day's first celebration. */
    days: { label: string; first: number }[];
    items: Record<
      CelebrationId,
      {
        name: string;
        /** Small line under the name: Devanagari in English, the English name in Gujarati. */
        sub: string;
        day: string;
        time: string;
        venue: string;
        blurb: string;
        wear: string;
      }
    >;
    dress: { eyebrow: string; title: string; alt: string; text: string; paletteAria: string; colours: Record<PaletteId, string> };
  };
  day: { eyebrow: string; title: string; sub: string; items: Record<TimelineIcon, { time: string; title: string; note: string }> };
  vows: {
    eyebrow: string;
    title: string;
    sub: string;
    alt: string;
    listAria: string;
    /** `{n}` is the vow number. */
    stepLabel: string;
    hint: string;
    items: { numeral: string; deva: string; title: string; text: string }[];
  };
  story: { eyebrow: string; title: string; alt: string; items: { year: string; title: string; text: string }[] };
  venue: {
    eyebrow: string;
    title: string;
    alt: string;
    name: string;
    address: string;
    openMaps: string;
    faq: Record<FaqIcon, { title: string; body: string }>;
  };
  share: {
    aria: string;
    title: string;
    text: string;
    copied: string;
    selected: string;
    giftTitle: string;
    giftText: string;
  };
  footer: { thanks: string; line: string };
  backdrop: { eyebrow: string };
  nav: { sideAria: string; dockAria: string; items: Record<NavId, { label: string; side: string }> };
};
