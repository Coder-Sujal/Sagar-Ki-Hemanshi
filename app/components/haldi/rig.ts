/**
 * Cut-out puppet rig.
 *
 * Each character is a sprite SVG (public/illustrations/haldi/rig/<id>.svg) with one
 * <g id> per body part, already translated so the part's pivot sits at (0, 0):
 *   head, body, upperArm, forearm, armBack
 *
 * All numbers below are in the sprite's own units ("kit units"), relative to the
 * root: the point between the feet on the floor. Puppets face right by default.
 */

export type Vec = [number, number];

export type RigDef = {
  id: string;
  label: string;
  sprite: string;
  height: number; // root → top of head
  neck: Vec; // where the head pivots
  shoulderFront: Vec;
  shoulderBack: Vec;
  elbow: Vec; // elbow, in upper-arm space
  palm: Vec; // palm centre, in forearm space (where haldi sits / what touches the cheek)
};

export const GROOM_MOTHER: RigDef = {
  id: "groom-mother",
  label: "Groom's Mother",
  sprite: "/illustrations/haldi/rig/groom-mother.svg",
  height: 2941,
  neck: [79, -2022],
  shoulderFront: [-108, -1914],
  shoulderBack: [-36, -1932],
  elbow: [0, 555],
  palm: [40, 667],
};

/** Joint angles in degrees. Positive = clockwise on screen (for a right-facing puppet, + swings back). */
export type Pose = {
  head: number;
  ua: number; // front upper arm
  fa: number; // front forearm, relative to the upper arm
  back: number; // back arm
};

export const REST: Pose = { head: 0, ua: 0, fa: 0, back: 0 };

const rot = ([x, y]: Vec, deg: number): Vec => {
  const r = (deg * Math.PI) / 180;
  const c = Math.cos(r);
  const s = Math.sin(r);
  return [x * c - y * s, x * s + y * c];
};
const add = (a: Vec, b: Vec): Vec => [a[0] + b[0], a[1] + b[1]];

/** Forward kinematics: palm position relative to the root, in kit units. */
export function palmAt(rig: RigDef, ua: number, fa: number): Vec {
  const forearm = rot(rig.palm, fa);
  return add(rig.shoulderFront, rot(add(rig.elbow, forearm), ua));
}

/**
 * Tiny IK: find the upper-arm angle that puts the palm at height `y` (kit units,
 * relative to the root) for a fixed forearm bend. Searches forward-reaching angles.
 */
export function reachHeight(rig: RigDef, y: number, fa: number): { ua: number; palm: Vec } {
  let best = { ua: 0, palm: palmAt(rig, 0, fa), err: Infinity };
  for (let ua = 0; ua >= -150; ua -= 0.5) {
    const palm = palmAt(rig, ua, fa);
    const err = Math.abs(palm[1] - y);
    if (palm[0] > 0 && err < best.err) best = { ua, palm, err };
  }
  return { ua: best.ua, palm: best.palm };
}
