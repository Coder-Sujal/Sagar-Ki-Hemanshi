/**
 * Haldi scene cast. Artwork lives in /public/illustrations/haldi/characters.
 *
 * - `w` / `h`: the SVG's viewBox size. All characters were cut from one lineup,
 *   so their sizes are directly comparable (kids are genuinely shorter).
 * - `x`: horizontal centre in the scene, in % of scene width.
 * - `face`: where the cheeks are, as fractions of the character's own box.
 *   Used to place the haldi smudges and aim the splash.
 */
export type Row = "back" | "front";

export type CastMember = {
  id: string;
  label: string;
  row: Row;
  x: number;
  w: number;
  h: number;
  face: { x: number; y: number };
};

/** Height of the tallest character (viewBox units); everyone is scaled against it. */
export const TALLEST = 1573;

/** Backdrop viewBox size. */
export const SCENE = { w: 5209, h: 3646 };

/** Row placement, in % of the scene height. */
export const ROWS: Record<Row, { bottom: number; height: number; depth: number }> = {
  back: { bottom: 17, height: 50, depth: 6 },
  front: { bottom: 2, height: 64, depth: 14 },
};

// Drawn back row first so the front row naturally sits on top.
export const CAST: CastMember[] = [
  { id: "aunt", label: "Aunt", row: "back", x: 15, w: 592, h: 1446, face: { x: 0.49, y: 0.155 } },
  { id: "groom-father", label: "Groom's Father", row: "back", x: 26, w: 653, h: 1573, face: { x: 0.52, y: 0.128 } },
  { id: "groom-mother", label: "Groom's Mother", row: "back", x: 35, w: 683, h: 1539, face: { x: 0.54, y: 0.19 } },
  { id: "grandmother", label: "Dadi", row: "back", x: 50, w: 614, h: 1430, face: { x: 0.48, y: 0.146 } },
  { id: "bride-mother", label: "Bride's Mother", row: "back", x: 65, w: 619, h: 1447, face: { x: 0.5, y: 0.155 } },
  { id: "bride-father", label: "Bride's Father", row: "back", x: 75, w: 634, h: 1552, face: { x: 0.5, y: 0.125 } },
  { id: "cousin-boy", label: "Cousin", row: "front", x: 19, w: 490, h: 1240, face: { x: 0.48, y: 0.128 } },
  { id: "groom", label: "Sagar · Groom", row: "front", x: 43, w: 652, h: 1572, face: { x: 0.5, y: 0.128 } },
  { id: "bride", label: "Hemanshi · Bride", row: "front", x: 57, w: 564, h: 1461, face: { x: 0.47, y: 0.155 } },
  { id: "cousin-girl", label: "Cousin", row: "front", x: 84, w: 412, h: 1062, face: { x: 0.49, y: 0.155 } },
];
