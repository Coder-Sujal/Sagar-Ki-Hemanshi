import { cx } from "../_lib/utils";

/** Renders one symbol from <IconSprite />. Size and stroke come from the .ic class. */
export function Icon({ name, className }: { name: string; className?: string }) {
  return (
    <svg className={cx("ic", className)} aria-hidden="true" focusable="false">
      <use href={`#i-${name}`} />
    </svg>
  );
}

/** All line icons, rendered once per page and referenced with <use>. */
export function IconSprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="i-sprig" viewBox="0 0 60 32">
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          d="M4 16h52 M30 16c-6-2-10-6-11-11 5 1 9 5 11 11Zm0 0c6-2 10-6 11-11-5 1-9 5-11 11Zm0 0c-6 2-10 6-11 11 5-1 9-5 11-11Zm0 0c6 2 10 6 11 11-5-1-9-5-11-11Z"
        />
      </symbol>
      <symbol id="i-home" viewBox="0 0 24 24"><path d="M4 11 12 4l8 7v9h-5v-5H9v5H4Z" /></symbol>
      <symbol id="i-sparkle" viewBox="0 0 24 24"><path d="M12 3c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7Z M19 16c.3 1.8 1.2 2.7 3 3-1.8.3-2.7 1.2-3 3-.3-1.8-1.2-2.7-3-3 1.8-.3 2.7-1.2 3-3Z" /></symbol>
      <symbol id="i-clock" viewBox="0 0 24 24"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 7v5l3 2" /></symbol>
      <symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" /></symbol>
      <symbol id="i-mail" viewBox="0 0 24 24"><path d="M3 6h18v12H3Z M3 6l9 7 9-7" /></symbol>
      <symbol id="i-play" viewBox="0 0 24 24"><path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10.4-6.5a.8.8 0 0 0 0-1.4L9.2 4.8A.8.8 0 0 0 8 5.5Z" /></symbol>
      <symbol id="i-pause" viewBox="0 0 24 24"><path d="M7 5h3.5v14H7Z M13.5 5H17v14h-3.5Z" /></symbol>
      <symbol id="i-prev" viewBox="0 0 24 24"><path d="M18 6v12l-8-6Z M6 6v12" /></symbol>
      <symbol id="i-next" viewBox="0 0 24 24"><path d="M6 6v12l8-6Z M18 6v12" /></symbol>
      <symbol id="i-shuffle" viewBox="0 0 24 24"><path d="M3 7h3c5 0 7 10 12 10h3 M3 17h3c2 0 3.5-1.6 4.6-3.6 M13.4 9.6C14.5 8 16 7 18 7h3 M18 4l3 3-3 3 M18 14l3 3-3 3" /></symbol>
      <symbol id="i-repeat" viewBox="0 0 24 24"><path d="M4 11V9a3 3 0 0 1 3-3h13 M17 3l3 3-3 3 M20 13v2a3 3 0 0 1-3 3H4 M7 21l-3-3 3-3" /></symbol>
      <symbol id="i-safa" viewBox="0 0 48 48"><path d="M8 28c0-10 7-16 16-16s16 6 16 16 M8 28c5 3 10 4 16 4s11-1 16-4 M8 28l-1 5c5.5 3 11 4.2 17 4.2S35.5 36 41 33l-1-5 M24 12c-1.5-3-1-6 1.6-8 M17 17c5 3 9 8 11 15 M33 15c-4 2.5-6 6-7 10 M38 22c3 1 5 3 5.5 6.5" /></symbol>
      <symbol id="i-drum" viewBox="0 0 48 48"><path d="M8 16c0-3.3 7.2-6 16-6s16 2.7 16 6v16c0 3.3-7.2 6-16 6s-16-2.7-16-6Z M8 16c0 3.3 7.2 6 16 6s16-2.7 16-6 M13 20.5 18 36 M24 22l0 16 M35 20.5 30 36 M18 22l-5 13.5 M30 22l5 13.5 M24 4v4 M20 5l1.5 3 M28 5l-1.5 3" /></symbol>
      <symbol id="i-garland" viewBox="0 0 48 48">
        <path d="M8 6c0 18 7 28 16 28s16-10 16-28" strokeWidth="4.2" strokeDasharray=".1 4.6" />
        <path d="M24 34v6 M20 42h8 M24 40c-2 1-3.5 3-4 5 M24 40c2 1 3.5 3 4 5" />
      </symbol>
      <symbol id="i-agni" viewBox="0 0 48 48"><path d="M24 5c6 8 10 12.6 10 19a10 10 0 0 1-20 0c0-4.2 2-7 4.8-9.2.4 4 2.4 6 5.2 6.4C22.8 16 22 10.8 24 5Z M24 22c2.4 3 4 5 4 7.6a4 4 0 0 1-8 0c0-2.6 1.6-4.6 4-7.6Z M7 42h34 M11 42l2-7h22l2 7 M15 35v-2 M33 35v-2" /></symbol>
      <symbol id="i-thali" viewBox="0 0 48 48"><path d="M24 40a16 16 0 1 0 0-32 16 16 0 0 0 0 32Z M24 34a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z M19 22a2 2 0 1 0 0-.1 M27 20a2 2 0 1 0 0-.1 M27 28a2 2 0 1 0 0-.1 M20 28.5a2 2 0 1 0 0-.1" /></symbol>
      <symbol id="i-doli" viewBox="0 0 48 48"><path d="M4 16h40 M12 16c0-5 5.4-9 12-9s12 4 12 9 M14 16v18h20V16 M10 38h28 M14 34l-2 4 M34 34l2 4 M20 22h8v12h-8Z M24 4v3" /></symbol>
      <symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 21.5S2 15.6 2 8.6a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 7-10 12.9-10 12.9Z" /></symbol>
      <symbol id="i-camera" viewBox="0 0 24 24"><path d="M3 8h4l2-3h6l2 3h4v11H3Z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" /></symbol>
      <symbol id="i-gift" viewBox="0 0 24 24"><path d="M4 10h16v10H4Z M3 7h18v3H3Z M12 7v13 M12 7c-2-4-6-4-6-1.5S9 7 12 7Zm0 0c2-4 6-4 6-1.5S15 7 12 7Z" /></symbol>
      <symbol id="i-music" viewBox="0 0 24 24"><path d="M9 18V5l11-2v13 M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z M20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></symbol>
      <symbol id="i-copy" viewBox="0 0 24 24"><path d="M9 9h11v11H9Z M5 15H4V4h11v1" /></symbol>
      <symbol id="i-cal" viewBox="0 0 24 24"><path d="M4 5h16v15H4Z M4 10h16 M8 3v4 M16 3v4" /></symbol>
      <symbol id="i-up" viewBox="0 0 24 24"><path d="M12 19V5 M6 11l6-6 6 6" /></symbol>
      <symbol id="i-chev" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6" /></symbol>
      <symbol id="i-plane" viewBox="0 0 24 24"><path d="M21 12.5 3 5l3 7.5L3 20Z M6 12.5h8" /></symbol>
      <symbol id="i-bed" viewBox="0 0 24 24"><path d="M3 19V6 M3 15h18v4 M21 15v-3a3 3 0 0 0-3-3h-7v6 M7 12.5a1.8 1.8 0 1 0 0-.1" /></symbol>
      <symbol id="i-sun" viewBox="0 0 24 24"><path d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z M12 2v2 M12 20v2 M4.9 4.9l1.4 1.4 M17.7 17.7l1.4 1.4 M2 12h2 M20 12h2 M4.9 19.1l1.4-1.4 M17.7 6.3l1.4-1.4" /></symbol>
      <symbol id="i-phone-off" viewBox="0 0 24 24"><path d="M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z M11 18h2 M3 3l18 18" /></symbol>
      <symbol id="i-child" viewBox="0 0 24 24"><path d="M12 7a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z M8 22v-6l-2-1 1-5h10l1 5-2 1v6 M12 16v6" /></symbol>
      <symbol id="i-leaf" viewBox="0 0 24 24"><path d="M5 19C5 10 10 5 20 4c0 10-5 15-14 15Z M5 19l8-8" /></symbol>
    </svg>
  );
}
