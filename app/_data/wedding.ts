import type { StaticImageData } from "next/image";

import baraat from "../_assets/baraat.webp";
import haldi from "../_assets/haldi.webp";
import mandap from "../_assets/mandap.webp";
import mehendi from "../_assets/mehendi.webp";
import reception from "../_assets/reception.webp";
import sangeet from "../_assets/sangeet.webp";

/*
 * Every word, date and place on the site lives in this file.
 * Items marked PLACEHOLDER still need the couple's real details.
 */

export const couple = {
  groom: "Sagar",
  bride: "Hemanshi",
  hashtag: "#SagarWedsHemanshi",
};

export const wedding = {
  // PLACEHOLDER: dates, city and venue
  dateShort: "13 · 02 · 2027",
  dateLong: "Saturday, 13 February 2027",
  dateEyebrow: "Shubh Vivah · 13 February 2027",
  weekday: "Saturday",
  day: "13",
  month: "February",
  year: "2027",
  festivalSpan: "11 – 14 February",
  city: "Udaipur, Rajasthan",
  /** Start of the pheras, used by the countdown. */
  pherasAt: "2027-02-13T18:30:00+05:30",
  rsvpBy: "10 January 2027",
  parents: {
    groom: "Shri & Smt. Groom's Parents",
    bride: "Shri & Smt. Bride's Parents",
  },
  venue: {
    name: "Haveli Rangmahal",
    address: "Lakeside Road, near Lake Pichola, Udaipur, Rajasthan 313001",
    mapsUrl: "https://maps.google.com/?q=Lake+Pichola+Udaipur",
  },
  calendarUrl:
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sagar+%26+Hemanshi%27s+Wedding&dates=20270213T103000Z/20270213T173000Z&location=Udaipur%2C+Rajasthan&details=Pheras+at+6%3A30+PM+IST",
};

export const calendar = {
  year: 2027,
  /** 1 = January */
  month: 2,
  weddingDay: 13,
  eventDays: [11, 12, 14],
};

export type Celebration = {
  name: string;
  deva: string;
  image: StaticImageData;
  day: string;
  time: string;
  venue: string;
  blurb: string;
  wear: string;
  swatches: string[];
  /** Soft colour wash behind the illustration. */
  tone: string;
};

// PLACEHOLDER: times, venues and descriptions
export const celebrations: Celebration[] = [
  {
    name: "Haldi",
    deva: "हल्दी",
    image: haldi,
    day: "Thu · 11 Feb",
    time: "10:00 AM",
    venue: "The Courtyard",
    blurb: "Turmeric, laughter and a little mess. Wear something you don’t mind turning yellow.",
    wear: "Yellow & white",
    swatches: ["#F2C14E", "#FFF4D6"],
    tone: "rgba(242,193,78,.28)",
  },
  {
    name: "Mehendi",
    deva: "मेहंदी",
    image: mehendi,
    day: "Thu · 11 Feb",
    time: "4:00 PM",
    venue: "Bagh Garden Lawns",
    blurb: "Henna, folk songs and chai under the trees. Sagar’s name is hidden in the bride’s mehendi.",
    wear: "Shades of green",
    swatches: ["#8BA35A", "#C9D6A0"],
    tone: "rgba(139,163,90,.24)",
  },
  {
    name: "Sangeet",
    deva: "संगीत",
    image: sangeet,
    day: "Fri · 12 Feb",
    time: "7:30 PM",
    venue: "Durbar Hall",
    blurb: "Both families have rehearsed for months. Expect garba, Bollywood and one very ambitious uncle.",
    wear: "Jewel tones & sequins",
    swatches: ["#8C2F55", "#2F4A7A", "#B08D4C"],
    tone: "rgba(140,47,85,.16)",
  },
  {
    name: "Baraat",
    deva: "बारात",
    image: baraat,
    day: "Sat · 13 Feb",
    time: "4:00 PM",
    venue: "From Lake Gate",
    blurb: "Dhol, a decorated ghodi and the groom’s side dancing all the way to the mandap.",
    wear: "Pastels · safas provided",
    swatches: ["#F2D3CC", "#E8A93E"],
    tone: "rgba(232,169,62,.22)",
  },
  {
    name: "Vivah",
    deva: "विवाह",
    image: mandap,
    day: "Sat · 13 Feb",
    time: "6:30 PM",
    venue: "Lakeside Mandap",
    blurb: "Pheras around the sacred fire, the seven vows and sindoor. Please be seated by 6:15 PM.",
    wear: "Reds, pinks & gold",
    swatches: ["#B5352F", "#D97A8E", "#B08D4C"],
    tone: "rgba(217,122,142,.2)",
  },
  {
    name: "Reception",
    deva: "स्वागत",
    image: reception,
    day: "Sun · 14 Feb",
    time: "7:30 PM",
    venue: "Sheesh Mahal Terrace",
    blurb: "Dinner, toasts and our first dance as husband and wife, under the lights of the old city.",
    wear: "Indo-western · ivory & gold",
    swatches: ["#F6EEDC", "#B08D4C", "#3D4626"],
    tone: "rgba(176,141,76,.2)",
  },
];

/** Day chips above the carousel: label and the index of that day's first celebration. */
export const celebrationDays = [
  { label: "Thu 11", first: 0 },
  { label: "Fri 12", first: 2 },
  { label: "Sat 13", first: 3 },
  { label: "Sun 14", first: 5 },
];

export const palette = [
  { name: "Sage", color: "#C9D1AE" },
  { name: "Blush", color: "#F2D3CC" },
  { name: "Ivory", color: "#F6EEDC" },
  { name: "Marigold", color: "#E8A93E" },
  { name: "Rani", color: "#9C4467" },
];

export type TimelineIcon = "safa" | "drum" | "garland" | "agni" | "thali" | "doli";

export const weddingDay: { time: string; icon: TimelineIcon; title: string; note: string }[] = [
  { time: "3:30 PM", icon: "safa", title: "Safa tying", note: "Lake Gate" },
  { time: "4:00 PM", icon: "drum", title: "Baraat", note: "Dhol & dancing" },
  { time: "5:30 PM", icon: "garland", title: "Jaimala", note: "Garlands exchanged" },
  { time: "6:30 PM", icon: "agni", title: "Pheras", note: "Shubh muhurat" },
  { time: "8:30 PM", icon: "thali", title: "Dinner", note: "Rajasthani thali" },
  { time: "11:00 PM", icon: "doli", title: "Vidaai", note: "A happy farewell" },
];

export const vows = [
  { numeral: "१", deva: "पहला फेरा", title: "For nourishment", text: "We promise to provide for our home and share every meal, in plenty and in lean seasons." },
  { numeral: "२", deva: "दूसरा फेरा", title: "For strength", text: "We promise to grow strong together in body, mind and spirit, and to hold each other up." },
  { numeral: "३", deva: "तीसरा फेरा", title: "For prosperity", text: "We promise to earn honestly, spend wisely and share what we have." },
  { numeral: "४", deva: "चौथा फेरा", title: "For happiness", text: "We promise joy, respect and understanding, and to treat each other’s families as our own." },
  { numeral: "५", deva: "पाँचवाँ फेरा", title: "For family", text: "We promise to care for the elders who raised us and the children who may fill our home." },
  { numeral: "६", deva: "छठा फेरा", title: "For health", text: "We promise to walk through every season together and look after each other." },
  { numeral: "७", deva: "सातवाँ फेरा", title: "For friendship", text: "We promise to be lifelong companions and best friends in every step that follows." },
];

// PLACEHOLDER: the couple's real story
export const story = [
  {
    year: "2021",
    title: "One missed step",
    text: "A crowded Navratri garba ground in Ahmedabad. Hemanshi laughed, Sagar said he did it on purpose, and they kept talking long after the music stopped.",
  },
  {
    year: "2025",
    title: "The question",
    text: "Sunrise at the ghats, both families hiding nearby. Hemanshi said yes before Sagar finished the sentence.",
  },
  {
    year: "2027",
    title: "Seven steps",
    text: "Now we walk around the sacred fire, and we want everyone who brought us here beside us.",
  },
];

export type FaqIcon = "plane" | "bed" | "sun" | "phone-off" | "child" | "leaf";

export const faq: { icon: FaqIcon; title: string; body: string }[] = [
  { icon: "plane", title: "Getting there", body: "Maharana Pratap Airport (UDR) is about 25 minutes away. We'll run pickups on 10 and 11 February." },
  { icon: "bed", title: "Where to stay", body: "Rooms are held for family and friends at the haveli. Mention the wedding when you call to book." },
  { icon: "sun", title: "Weather", body: "February days are warm, around 26°C, and nights cool to about 12°C. Bring a shawl for the evenings." },
  { icon: "phone-off", title: "Unplugged pheras", body: "Our photographers have the ceremony covered. Please keep phones away during the pheras." },
  { icon: "child", title: "Little ones", body: "Children are welcome at every event. There's a play corner at the Sangeet." },
  { icon: "leaf", title: "Food", body: "Every meal is vegetarian. Jain and no onion-garlic plates are available on request." },
];

export const playlistSeed = ["Din Shagna Da · Jasleen Royal", "Kudmayi · Shahid Mallya"];

/** Sections shown in the bottom dock and the desktop side menu. */
export const navItems = [
  { id: "home", label: "Home", side: "Welcome", icon: "home" },
  { id: "events", label: "Events", side: "Celebrations", icon: "sparkle" },
  { id: "day", label: "The day", side: "The day", icon: "clock" },
  { id: "vows", label: "Vows", side: "Seven vows", icon: "flame" },
  { id: "venue", label: "Venue", side: "Venue", icon: "pin" },
  { id: "rsvp", label: "RSVP", side: "RSVP", icon: "mail" },
] as const;
