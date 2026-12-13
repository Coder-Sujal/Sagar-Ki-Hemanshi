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
      {/* A kankotri flourish: a tendril that ends in a curl, drawn to sit left of a heading. */}
      <symbol id="i-curl" viewBox="0 0 34 16">
        <path
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
          d="M33 9.5H14.5C9 9.5 4 7.6 4 4.6 4 2.5 5.8 1 7.8 1s3.4 1.4 3.4 3.1c0 1.5-1.1 2.5-2.5 2.5-1.1 0-1.9-.7-1.9-1.7 M24 9.5c1.2-2.6 3.6-4 6.4-3.9 M20 9.5c-.9 2.4-2.9 3.9-5.4 4.3"
        />
      </symbol>
      <symbol id="i-home" viewBox="0 0 24 24"><path d="M4 11 12 4l8 7v9h-5v-5H9v5H4Z" /></symbol>
      <symbol id="i-sparkle" viewBox="0 0 24 24"><path d="M12 3c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7Z M19 16c.3 1.8 1.2 2.7 3 3-1.8.3-2.7 1.2-3 3-.3-1.8-1.2-2.7-3-3 1.8-.3 2.7-1.2 3-3Z" /></symbol>
      <symbol id="i-clock" viewBox="0 0 24 24"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M12 7v5l3 2" /></symbol>
      <symbol id="i-diya" viewBox="0 0 24 24"><path d="M12 2.5c1.9 2.7 3.5 4.4 3.5 6.6a3.5 3.5 0 0 1-7 0c0-2.2 1.6-3.9 3.5-6.6Z M12 12.6V14 M3 14h18c-.6 4-4.4 7-9 7s-8.4-3-9-7Z" /></symbol>
      <symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z M12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" /></symbol>
      <symbol id="i-phone" viewBox="0 0 24 24"><path d="M5 4h3.5l1.6 4.2-2.2 1.5a11 11 0 0 0 6.4 6.4l1.5-2.2 4.2 1.6V19a1.5 1.5 0 0 1-1.6 1.5C10.8 20 4 13.2 3.5 5.6A1.5 1.5 0 0 1 5 4Z" /></symbol>
      <symbol id="i-globe" viewBox="0 0 24 24"><path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z M3 12h18 M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" /></symbol>
      <symbol id="i-play" viewBox="0 0 24 24"><path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10.4-6.5a.8.8 0 0 0 0-1.4L9.2 4.8A.8.8 0 0 0 8 5.5Z" /></symbol>
      <symbol id="i-pause" viewBox="0 0 24 24"><path d="M7 5h3.5v14H7Z M13.5 5H17v14h-3.5Z" /></symbol>
      <symbol id="i-prev" viewBox="0 0 24 24"><path d="M18 6v12l-8-6Z M6 6v12" /></symbol>
      <symbol id="i-next" viewBox="0 0 24 24"><path d="M6 6v12l8-6Z M18 6v12" /></symbol>
      <symbol id="i-shuffle" viewBox="0 0 24 24"><path d="M3 7h3c5 0 7 10 12 10h3 M3 17h3c2 0 3.5-1.6 4.6-3.6 M13.4 9.6C14.5 8 16 7 18 7h3 M18 4l3 3-3 3 M18 14l3 3-3 3" /></symbol>
      <symbol id="i-repeat" viewBox="0 0 24 24"><path d="M4 11V9a3 3 0 0 1 3-3h13 M17 3l3 3-3 3 M20 13v2a3 3 0 0 1-3 3H4 M7 21l-3-3 3-3" /></symbol>
      <symbol id="i-heart" viewBox="0 0 24 24"><path d="M12 21.5S2 15.6 2 8.6a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 7-10 12.9-10 12.9Z" /></symbol>
      <symbol id="i-camera" viewBox="0 0 24 24"><path d="M3 8h4l2-3h6l2 3h4v11H3Z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" /></symbol>
      <symbol id="i-copy" viewBox="0 0 24 24"><path d="M9 9h11v11H9Z M5 15H4V4h11v1" /></symbol>
      <symbol id="i-cal" viewBox="0 0 24 24"><path d="M4 5h16v15H4Z M4 10h16 M8 3v4 M16 3v4" /></symbol>
      <symbol id="i-left" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></symbol>
      <symbol id="i-right" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" /></symbol>
      <symbol id="i-up" viewBox="0 0 24 24"><path d="M12 19V5 M6 11l6-6 6 6" /></symbol>
    </svg>
  );
}
