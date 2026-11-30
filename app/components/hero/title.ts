/**
 * Draws the hero title into an offscreen canvas so the water effect can bend
 * it along with the media. Uses the same fonts next/font loads for the page.
 */

export const TITLE = { first: "Sagar", joiner: "weds", second: "Hemanshi", date: "16 · 02 · 2027" };

export type TitleFonts = { script: string; serif: string; sans: string };

/** Reads the font-family stacks next/font put on <html> and waits for the faces. */
export async function loadTitleFonts(): Promise<TitleFonts> {
  const css = getComputedStyle(document.documentElement);
  const fonts = {
    script: css.getPropertyValue("--font-great-vibes").trim() || "cursive",
    serif: css.getPropertyValue("--font-cormorant").trim() || "Georgia, serif",
    sans: css.getPropertyValue("--font-mulish").trim() || "system-ui, sans-serif",
  };
  await Promise.all([
    document.fonts.load(`120px ${fonts.script}`, TITLE.first + TITLE.second),
    document.fonts.load(`italic 500 40px ${fonts.serif}`, TITLE.joiner),
    document.fonts.load(`600 14px ${fonts.sans}`, TITLE.date),
  ]).catch(() => {});
  return fonts;
}

const IVORY = "#fdf6ea";

function goldGradient(ctx: CanvasRenderingContext2D, top: number, bottom: number) {
  const g = ctx.createLinearGradient(0, top, 0, bottom);
  g.addColorStop(0, "#f3dfa0");
  g.addColorStop(0.45, "#e2c056");
  g.addColorStop(1, "#c9a227");
  return g;
}

/** Text with extra letter spacing, drawn centred on x. */
function tracked(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, spacing: number) {
  const chars = [...text];
  const widths = chars.map((c) => ctx.measureText(c).width);
  const total = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1);
  let cx = x - total / 2;
  ctx.textAlign = "left";
  chars.forEach((c, i) => {
    ctx.fillText(c, cx, y);
    cx += widths[i] + spacing;
  });
}

/**
 * Returns a canvas the size of the hero (in device pixels) with the title
 * drawn on a transparent background.
 */
export function drawTitle(cssW: number, cssH: number, dpr: number, fonts: TitleFonts) {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(cssW * dpr));
  canvas.height = Math.max(1, Math.round(cssH * dpr));
  const ctx = canvas.getContext("2d")!;
  ctx.scale(dpr, dpr);
  ctx.textBaseline = "alphabetic";

  const wide = cssW >= 760;
  const cx = cssW / 2;
  const shadow = (blur: number, alpha: number) => {
    ctx.shadowColor = `rgba(28, 14, 6, ${alpha})`;
    ctx.shadowBlur = blur;
    ctx.shadowOffsetY = blur / 6;
  };

  let blockTop: number;
  let blockBottom: number;

  if (wide) {
    // One line: Sagar  weds  Hemanshi
    let size = Math.min(cssW * 0.105, cssH * 0.19, 168);
    const measure = () => {
      ctx.font = `${size}px ${fonts.script}`;
      const a = ctx.measureText(TITLE.first).width;
      const b = ctx.measureText(TITLE.second).width;
      ctx.font = `italic 500 ${size * 0.3}px ${fonts.serif}`;
      const j = ctx.measureText(TITLE.joiner).width;
      return { a, b, j, gap: size * 0.28 };
    };
    let m = measure();
    const fit = cssW * 0.86;
    const total = () => m.a + m.b + m.j + m.gap * 2;
    if (total() > fit) {
      size *= fit / total();
      m = measure();
    }
    const baseline = cssH * 0.5 + size * 0.22;
    let x = cx - total() / 2;

    shadow(size * 0.35, 0.45);
    ctx.fillStyle = IVORY;
    ctx.textAlign = "left";
    ctx.font = `${size}px ${fonts.script}`;
    ctx.fillText(TITLE.first, x, baseline);
    x += m.a + m.gap;

    shadow(size * 0.2, 0.4);
    ctx.font = `italic 500 ${size * 0.3}px ${fonts.serif}`;
    ctx.fillStyle = goldGradient(ctx, baseline - size * 0.5, baseline);
    ctx.fillText(TITLE.joiner, x, baseline - size * 0.22);
    x += m.j + m.gap;

    shadow(size * 0.35, 0.45);
    ctx.fillStyle = IVORY;
    ctx.font = `${size}px ${fonts.script}`;
    ctx.fillText(TITLE.second, x, baseline);

    blockTop = baseline - size * 0.85;
    blockBottom = baseline + size * 0.3;
  } else {
    // Stacked for phones
    let size = Math.min(cssW * 0.25, cssH * 0.13, 130);
    ctx.font = `${size}px ${fonts.script}`;
    const widest = Math.max(ctx.measureText(TITLE.first).width, ctx.measureText(TITLE.second).width);
    if (widest > cssW * 0.84) size *= (cssW * 0.84) / widest;

    const lineGap = size * 0.95;
    const first = cssH * 0.47 - lineGap * 0.55;
    ctx.textAlign = "center";

    shadow(size * 0.35, 0.45);
    ctx.fillStyle = IVORY;
    ctx.font = `${size}px ${fonts.script}`;
    ctx.fillText(TITLE.first, cx, first);

    shadow(size * 0.2, 0.4);
    ctx.font = `italic 500 ${size * 0.34}px ${fonts.serif}`;
    const joinY = first + lineGap * 0.5;
    ctx.fillStyle = goldGradient(ctx, joinY - size * 0.3, joinY);
    ctx.fillText(TITLE.joiner, cx, joinY);

    shadow(size * 0.35, 0.45);
    ctx.fillStyle = IVORY;
    ctx.font = `${size}px ${fonts.script}`;
    ctx.fillText(TITLE.second, cx, first + lineGap * 1.15);

    blockTop = first - size * 0.85;
    blockBottom = first + lineGap * 1.15 + size * 0.3;
  }

  // Eyebrow above, ornament and date below.
  const small = Math.max(10, Math.min(13, cssW * 0.03));
  shadow(10, 0.5);
  ctx.fillStyle = "rgba(253, 246, 234, 0.85)";
  ctx.font = `600 ${small}px ${fonts.sans}`;
  tracked(ctx, "TOGETHER WITH THEIR FAMILIES", cx, blockTop - small * 1.2, small * 0.45);

  const ornY = blockBottom + small * 1.6;
  ctx.shadowBlur = 0;
  ctx.strokeStyle = goldGradient(ctx, ornY - 4, ornY + 4);
  ctx.fillStyle = goldGradient(ctx, ornY - 4, ornY + 4);
  ctx.lineWidth = 1;
  const reach = Math.min(110, cssW * 0.2);
  for (const dir of [-1, 1]) {
    const line = ctx.createLinearGradient(cx + dir * 12, 0, cx + dir * (12 + reach), 0);
    line.addColorStop(0, "rgba(226, 192, 86, 0.95)");
    line.addColorStop(1, "rgba(226, 192, 86, 0)");
    ctx.strokeStyle = line;
    ctx.beginPath();
    ctx.moveTo(cx + dir * 12, ornY);
    ctx.lineTo(cx + dir * (12 + reach), ornY);
    ctx.stroke();
  }
  ctx.save();
  ctx.translate(cx, ornY);
  ctx.rotate(Math.PI / 4);
  ctx.fillRect(-3.5, -3.5, 7, 7);
  ctx.restore();

  shadow(10, 0.5);
  ctx.fillStyle = "rgba(253, 246, 234, 0.92)";
  ctx.font = `600 ${small * 1.05}px ${fonts.sans}`;
  tracked(ctx, TITLE.date, cx, ornY + small * 2.6, small * 0.55);

  return canvas;
}
