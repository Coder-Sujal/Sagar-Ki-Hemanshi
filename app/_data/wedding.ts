import type { StaticImageData } from "next/image";

import baraat from "../_assets/baraat.webp";
import garbo from "../_assets/garbo.webp";
import haldi from "../_assets/haldi.webp";
import mandapMuhurt from "../_assets/mandap-muhurt.webp";
import mandap from "../_assets/mandap.webp";
import sangeet from "../_assets/sangeet.webp";

/*
 * Facts that are the same in every language: dates, links, pictures and colours.
 * Every word guests read is in the dictionaries, app/_data/en.ts and app/_data/gu.ts.
 * Items marked PLACEHOLDER still need the couple's real details.
 */

export const hashtag = "#SagarWedsHemanshi";

export const wedding = {
  /** Start of the pheras, used by the countdown. */
  pherasAt: "2027-02-16T18:30:00+05:30",
  /** The "Add to calendar" event window, in UTC (4:00 PM to 11:00 PM IST). */
  calendarDates: "20270216T103000Z/20270216T173000Z",
};

/**
 * The music player's song, in S3 behind CloudFront (music/ in the memories bucket).
 * To change it, upload the new file under a new name: CloudFront and browsers keep this one for a year.
 * Its title and artist are in the dictionaries.
 */
export const song = {
  src: "https://d3mlgkjelsj9wb.cloudfront.net/music/aaj-sajeya.mp3",
  /** Its length, shown before the file loads: the player only fetches it on the first play. */
  seconds: 229,
};

export type PlaceId = "palace" | "home";

/** Where the celebrations happen. Names and addresses are in the dictionaries. */
export const places: Record<PlaceId, { mapsUrl: string }> = {
  palace: {
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Bapa+Sitaram+Wedding+Palace%2C+Anthem+Circle%2C+Ring+Road%2C+Surat",
  },
  home: {
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=RJD+Residency%2C+Pardi+Kanade%2C+Sachin%2C+Surat+394230",
  },
};

export const calendar = {
  year: 2027,
  /** 1 = January */
  month: 2,
  weddingDay: 16,
  eventDays: [14, 15],
};

export type CelebrationId = "sangeet" | "mandapMuhurt" | "haldi" | "garba" | "baraat" | "vivah";

/** The celebrations in order, with where each one happens. Their names and times are in the dictionaries. */
export const celebrations: {
  id: CelebrationId;
  place: PlaceId;
  image: StaticImageData;
  swatches: string[];
  /** Soft colour wash behind the illustration. */
  tone: string;
}[] = [
  { id: "sangeet", place: "home", image: sangeet, swatches: ["#8C2F55", "#2F4A7A", "#B08D4C"], tone: "rgba(140,47,85,.16)" },
  { id: "mandapMuhurt", place: "palace", image: mandapMuhurt, swatches: ["#B5352F", "#E8A93E", "#6E8B4E"], tone: "rgba(181,53,47,.14)" },
  { id: "haldi", place: "palace", image: haldi, swatches: ["#F2C14E", "#FFF4D6"], tone: "rgba(242,193,78,.28)" },
  { id: "garba", place: "palace", image: garbo, swatches: ["#9C4467", "#E8A93E", "#2F7A6B"], tone: "rgba(156,68,103,.16)" },
  { id: "baraat", place: "palace", image: baraat, swatches: ["#F2D3CC", "#E8A93E"], tone: "rgba(232,169,62,.22)" },
  { id: "vivah", place: "palace", image: mandap, swatches: ["#B5352F", "#D97A8E", "#B08D4C"], tone: "rgba(217,122,142,.2)" },
];

export type FamilyGroupId = "divyaAashish" | "aagaman" | "darshan" | "bhanej" | "mosal";

/** The family's name lists, in the order a kankotri prints them. The names are in the dictionaries. */
export const familyGroups: FamilyGroupId[] = ["divyaAashish", "aagaman", "darshan", "bhanej", "mosal"];

export type SisterGroupId = "baheno" | "bhatrijio";

/** The sisters' section: the groom's sisters, then his nieces. */
export const sisterGroups: SisterGroupId[] = ["baheno", "bhatrijio"];

export type ContactId = "jayantibhai" | "hasmukhbhai";

/**
 * Who guests can call, in the order shown, with each number as a phone dials it.
 * Their names, and each number as it is printed, are in the dictionaries.
 */
export const contacts: { id: ContactId; tel: string }[] = [
  { id: "jayantibhai", tel: "+918849466099" },
  { id: "hasmukhbhai", tel: "+919227927480" },
];

export type PaletteId = "sage" | "blush" | "ivory" | "marigold" | "rani";

export const palette: { id: PaletteId; color: string }[] = [
  { id: "sage", color: "#C9D1AE" },
  { id: "blush", color: "#F2D3CC" },
  { id: "ivory", color: "#F6EEDC" },
  { id: "marigold", color: "#E8A93E" },
  { id: "rani", color: "#9C4467" },
];

export type TimelineIcon = "drum" | "garland" | "agni" | "thali" | "doli";

/** The wedding-day timeline, in order. */
export const weddingDay: TimelineIcon[] = ["drum", "garland", "agni", "thali", "doli"];

export type NavId = "home" | "events" | "day" | "vows" | "venue";

/** Sections in the bottom dock and the desktop side menu, with their dock icons. */
export const nav: { id: NavId; icon: string }[] = [
  { id: "home", icon: "home" },
  { id: "events", icon: "sparkle" },
  { id: "day", icon: "clock" },
  { id: "vows", icon: "diya" },
  { id: "venue", icon: "pin" },
];
