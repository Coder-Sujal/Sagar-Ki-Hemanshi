import type { Locale } from "../_lib/locale";
import type { BlessingError } from "../_lib/blessing";
import type { CelebrationId, FamilyGroupId, NavId, PaletteId, PlaceId, SisterGroupId, TimelineIcon } from "./wedding";

/** One group of names as a kankotri prints it, under its own heading. */
export type NameGroup = {
  title: string;
  /** What the heading means, for guests who don't read Gujarati. Left out on the Gujarati page. */
  note?: string;
  /**
   * One person or couple each, with the honorific the card prints (સ્વ., અ.સૌ., શ્રી, કુ.).
   * The given name is between *asterisks*; what follows the last one (father's or husband's
   * name and surname) goes on a quieter second line. Two given names make a couple.
   */
  names: string[];
  /** The family's village, shown under each of the group's names. */
  place?: string;
};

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
  /** The venues: the Venue section shows the palace, and each event card shows its own place. */
  places: Record<PlaceId, { name: string; address: string }>;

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
    artist: string;
    seek: string;
    shuffle: string;
    restart: string;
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
        /** The family member hosting it, as on a printed kankotri. */
        host: string;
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
  /** The family's name lists, as on the inside page of a printed kankotri. */
  family: {
    eyebrow: string;
    title: string;
    sub: string;
    groups: Record<FamilyGroupId, NameGroup>;
  };
  /** The groom's sisters and nieces, in a section of their own after the family. */
  sisters: {
    /** The section's name for screen readers; it has no visible heading of its own. */
    aria: string;
    /** A sister or niece each: one given name, no couples. */
    groups: Record<SisterGroupId, NameGroup>;
  };
  /** The children's call: a short verse in the voice of the family's little ones. */
  tahuko: {
    eyebrow: string;
    title: string;
    /** The verse, one string per line. Words between *asterisks* are highlighted. */
    lines: string[];
    closing: string;
    signature: string;
    /** The children who sign the verse, in the order the family wants them listed. */
    names: string[];
    /** Under the illustration; tapping the children plays a dhol beat. */
    hint: string;
    /** Accessible name of the illustration button. */
    play: string;
  };
  memories: {
    eyebrow: string;
    title: string;
    sub: string;
    aria: string;
    previous: string;
    next: string;
    /** `{n}` and `{total}` are filled in. */
    counter: string;
    /** Alt text for a photo whose manifest entry has none (app/_lib/memories.ts). */
    alt: string;
  };
  venue: { eyebrow: string; title: string; alt: string; openMaps: string };
  blessings: {
    eyebrow: string;
    title: string;
    sub: string;
    name: string;
    namePlaceholder: string;
    message: string;
    messagePlaceholder: string;
    submit: string;
    sending: string;
    privacy: string;
    thanks: string;
    loading: string;
    empty: string;
    wallAria: string;
    errors: Record<BlessingError, string>;
  };
  share: {
    aria: string;
    title: string;
    text: string;
    copied: string;
    selected: string;
  };
  footer: { thanks: string; line: string };
  backdrop: { eyebrow: string };
  nav: { sideAria: string; dockAria: string; items: Record<NavId, { label: string; side: string }> };
};
