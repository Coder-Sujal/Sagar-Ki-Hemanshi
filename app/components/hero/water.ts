/**
 * Water ripple effect for the hero.
 *
 * One WebGL2 canvas draws the hero media (image or video) and the title, and
 * bends both through a simulated water surface:
 *
 *  1. A small grid of water heights lives on the GPU (two textures we swap
 *     between every step). Each step, every point is pulled towards the
 *     average of its neighbours — that is the wave equation — and slowly loses
 *     energy, so ripples spread out and fade.
 *  2. Pointer movement and a few ambient "raindrops" add bumps to that grid.
 *  3. The final pass reads the slope of the water at each pixel and samples
 *     the media and the title slightly offset by it (refraction), then adds a
 *     soft warm highlight on the wave crests.
 */

const VERT = /* glsl */ `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

// r = height, g = vertical velocity
const STEP_FRAG = /* glsl */ `#version 300 es
precision highp float;
uniform sampler2D uState;
uniform vec2 uTexel;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec4 s = texture(uState, vUv);
  float avg = (
    texture(uState, vUv - vec2(uTexel.x, 0.0)).r +
    texture(uState, vUv + vec2(uTexel.x, 0.0)).r +
    texture(uState, vUv - vec2(0.0, uTexel.y)).r +
    texture(uState, vUv + vec2(0.0, uTexel.y)).r
  ) * 0.25;
  s.g += (avg - s.r) * 2.0;
  s.g *= 0.992;
  s.r += s.g;
  s.r *= 0.997;
  outColor = s;
}`;

const MAX_DROPS = 16;

const DROP_FRAG = /* glsl */ `#version 300 es
precision highp float;
uniform sampler2D uState;
uniform vec4 uDrops[${MAX_DROPS}]; // x, y (0..1, bottom-left origin), radius (fraction of height), strength
uniform int uCount;
uniform float uAspect;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec4 s = texture(uState, vUv);
  for (int i = 0; i < ${MAX_DROPS}; i++) {
    if (i >= uCount) break;
    vec4 d = uDrops[i];
    vec2 diff = (vUv - d.xy) * vec2(uAspect, 1.0);
    float f = max(0.0, 1.0 - length(diff) / d.z);
    f = 0.5 - cos(f * 3.14159265) * 0.5;
    s.r += f * d.w;
  }
  outColor = s;
}`;

const RENDER_FRAG = /* glsl */ `#version 300 es
precision highp float;
uniform sampler2D uState;
uniform sampler2D uMedia;
uniform sampler2D uTitle;
uniform vec2 uSimTexel;
uniform vec4 uCover;   // xy = centre of the visible media area, zw = its size (media UV)
uniform float uZoom;
uniform float uReveal; // 0..1 title reveal
uniform float uAspect; // canvas width / height
in vec2 vUv;
out vec4 outColor;

void main() {
  float hL = texture(uState, vUv - vec2(uSimTexel.x, 0.0)).r;
  float hR = texture(uState, vUv + vec2(uSimTexel.x, 0.0)).r;
  float hD = texture(uState, vUv - vec2(0.0, uSimTexel.y)).r;
  float hU = texture(uState, vUv + vec2(0.0, uSimTexel.y)).r;
  vec2 slope = vec2(hR - hL, hU - hD);

  // Refraction: look through the water at a slightly shifted spot.
  vec2 offset = slope * 0.9;
  vec2 uv = vUv + offset;
  vec2 mediaUv = uCover.xy + (uv - 0.5) * uCover.zw / uZoom;
  vec3 col = texture(uMedia, mediaUv).rgb;

  // Gentle grade so the navbar and title stay legible on any footage.
  vec2 c = (vUv - 0.5) * vec2(uAspect, 1.0);
  float vignette = smoothstep(0.45, 1.25, length(c)) * 0.5;
  float topShade = smoothstep(0.72, 1.0, vUv.y) * 0.38;
  float bottomShade = smoothstep(0.4, 0.0, vUv.y) * 0.32;
  vec2 tc = c * vec2(0.55, 1.5);
  float titleScrim = exp(-dot(tc, tc) * 4.0) * 0.22 * uReveal;
  col *= (1.0 - vignette) * (1.0 - topShade) * (1.0 - bottomShade) * (1.0 - titleScrim);

  // Light catching the wave crests: warm on the lit side, faint shade behind.
  float light = dot(slope, normalize(vec2(-0.45, 0.9))) * 22.0;
  col += vec3(1.0, 0.92, 0.78) * max(light, 0.0) * 0.55;
  col *= 1.0 - max(-light, 0.0) * 0.18;

  // Title: refracts a touch more than the media so it feels like it floats.
  float e = uReveal * uReveal * (3.0 - 2.0 * uReveal);
  vec2 titleUv = vUv + offset * 1.35 + vec2(0.0, (1.0 - e) * -0.018);
  vec4 t = texture(uTitle, titleUv); // premultiplied alpha
  // Soft left-to-right wipe, like ink spreading on silk.
  float wipe = 1.0 - smoothstep(uReveal * 1.35 - 0.35, uReveal * 1.35, titleUv.x);
  float a = wipe * smoothstep(0.0, 0.25, uReveal);
  col = col * (1.0 - t.a * a) + t.rgb * a;

  outColor = vec4(col, 1.0);
}`;

type Media = HTMLImageElement | HTMLVideoElement;

export type Focus = [x: number, y: number];

type Drop = [x: number, y: number, radius: number, strength: number];

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(shader) ?? "shader compile failed");
  }
  return shader;
}

function program(gl: WebGL2RenderingContext, frag: string) {
  const p = gl.createProgram()!;
  gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, frag));
  gl.bindAttribLocation(p, 0, "aPos");
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(p) ?? "program link failed");
  }
  const uniforms = new Map<string, WebGLUniformLocation | null>();
  const u = (name: string) => {
    if (!uniforms.has(name)) uniforms.set(name, gl.getUniformLocation(p, name));
    return uniforms.get(name)!;
  };
  return { p, u };
}

const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

export class WaterScene {
  private gl: WebGL2RenderingContext;
  private step: ReturnType<typeof program>;
  private dropper: ReturnType<typeof program>;
  private render: ReturnType<typeof program>;
  private state: { tex: WebGLTexture; fbo: WebGLFramebuffer }[] = [];
  private current = 0;
  private simW = 0;
  private simH = 0;
  private mediaTex: WebGLTexture;
  private titleTex: WebGLTexture;
  private media: Media;
  private focus: Focus;
  private cssW = 1;
  private cssH = 1;
  private drops: Drop[] = [];
  private frame = 0;
  private running = false;
  private lastTime = 0;
  private accumulator = 0;
  private nextAmbient = 0;
  private videoDirty = true;
  private introAt = Infinity;
  private quietUntil = 0;
  private halfFloat: number;

  /** Returns null when the browser can't run the effect (the HTML fallback stays). */
  static create(canvas: HTMLCanvasElement, media: Media, focus: Focus) {
    try {
      const gl = canvas.getContext("webgl2", {
        antialias: false,
        alpha: false,
        depth: false,
        stencil: false,
        premultipliedAlpha: false,
        powerPreference: "high-performance",
      });
      if (!gl) return null;
      if (!gl.getExtension("EXT_color_buffer_float") && !gl.getExtension("EXT_color_buffer_half_float")) {
        return null;
      }
      return new WaterScene(gl, media, focus);
    } catch (err) {
      console.warn("Water effect unavailable:", err);
      return null;
    }
  }

  private constructor(gl: WebGL2RenderingContext, media: Media, focus: Focus) {
    this.gl = gl;
    this.media = media;
    this.focus = focus;
    this.halfFloat = gl.HALF_FLOAT;

    this.step = program(gl, STEP_FRAG);
    this.dropper = program(gl, DROP_FRAG);
    this.render = program(gl, RENDER_FRAG);

    // One triangle that covers the whole screen.
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);

    this.mediaTex = this.makeTexture();
    this.titleTex = this.makeTexture();
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    this.uploadMedia();

    if (media instanceof HTMLVideoElement && "requestVideoFrameCallback" in media) {
      const onFrame = () => {
        this.videoDirty = true;
        if (this.running) media.requestVideoFrameCallback(onFrame);
      };
      this.onVideoFrame = onFrame;
    }
  }

  private onVideoFrame?: () => void;

  private makeTexture() {
    const gl = this.gl;
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return tex;
  }

  private uploadMedia() {
    const gl = this.gl;
    const m = this.media;
    if (m instanceof HTMLVideoElement && m.readyState < 2) return;
    gl.bindTexture(gl.TEXTURE_2D, this.mediaTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, m);
  }

  private mediaSize() {
    const m = this.media;
    return m instanceof HTMLVideoElement
      ? [m.videoWidth || 16, m.videoHeight || 9]
      : [m.naturalWidth || 16, m.naturalHeight || 9];
  }

  /** Size in CSS pixels; dpr is already capped by the caller. */
  resize(cssW: number, cssH: number, dpr: number) {
    const gl = this.gl;
    this.cssW = cssW;
    this.cssH = cssH;
    const canvas = gl.canvas as HTMLCanvasElement;
    canvas.width = Math.max(1, Math.round(cssW * dpr));
    canvas.height = Math.max(1, Math.round(cssH * dpr));

    // The water runs at about a third of CSS resolution: plenty for smooth
    // ripples, and cheap enough for phones.
    const simW = Math.max(64, Math.round(cssW / 3));
    const simH = Math.max(64, Math.round(cssH / 3));
    if (simW === this.simW && simH === this.simH) return;
    this.simW = simW;
    this.simH = simH;

    for (const s of this.state) {
      gl.deleteTexture(s.tex);
      gl.deleteFramebuffer(s.fbo);
    }
    this.state = [0, 1].map(() => {
      const tex = this.makeTexture();
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, simW, simH, 0, gl.RGBA, this.halfFloat, null);
      const fbo = gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
        throw new Error("water: float framebuffer unsupported");
      }
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      return { tex, fbo };
    });
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  }

  /** The title, drawn at canvas resolution with a transparent background. */
  setTitle(source: HTMLCanvasElement) {
    const gl = this.gl;
    gl.bindTexture(gl.TEXTURE_2D, this.titleTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  }

  /**
   * Add a ripple. x, y are 0..1 from the top-left of the hero; radius is a
   * fraction of the hero height.
   */
  drop(x: number, y: number, radius: number, strength: number) {
    if (this.drops.length > 64) return;
    this.drops.push([x, 1 - y, radius, strength]);
    this.quietUntil = performance.now() + 4000;
  }

  /** Start the title reveal and the slow settle of the background. */
  playIntro(delay = 250) {
    this.introAt = performance.now() + delay;
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    if (this.onVideoFrame && this.media instanceof HTMLVideoElement) {
      this.media.requestVideoFrameCallback(this.onVideoFrame);
    }
    this.frame = requestAnimationFrame(this.tick);
  }

  stop() {
    this.running = false;
    cancelAnimationFrame(this.frame);
  }

  /**
   * Stops drawing. The context is deliberately not force-lost: React can
   * remount on the same <canvas>, and a lost context can't be recreated.
   */
  destroy() {
    this.stop();
  }

  private splashDone = false;

  private tick = (now: number) => {
    if (!this.running) return;
    this.frame = requestAnimationFrame(this.tick);
    const gl = this.gl;

    // Intro: one big, slow ring from the title, then the title wipes in.
    const sinceIntro = now - this.introAt;
    if (sinceIntro > 150 && !this.splashDone) {
      this.splashDone = true;
      this.drops.push([0.5, 0.54, 0.16, 0.045]);
    }
    const reveal = clamp01(sinceIntro / 2600);
    const settle = easeOutCubic(clamp01((sinceIntro + 250) / 9000));
    const zoom = 1.1 - 0.1 * settle;

    // Ambient raindrops in the lower half once the visitor has been still a while.
    if (sinceIntro > 3000 && now > this.nextAmbient && now > this.quietUntil) {
      this.drops.push([Math.random(), 0.08 + Math.random() * 0.32, 0.012 + Math.random() * 0.01, 0.012]);
      this.nextAmbient = now + 1400 + Math.random() * 2600;
    }

    // Fixed 60 Hz simulation so ripples move at the same speed on 120 Hz screens.
    this.accumulator = Math.min(this.accumulator + (now - this.lastTime), 1000 / 20);
    this.lastTime = now;

    gl.viewport(0, 0, this.simW, this.simH);
    if (this.drops.length) this.applyDrops();
    while (this.accumulator >= 1000 / 60) {
      this.accumulator -= 1000 / 60;
      this.pass(this.step, (u) => gl.uniform2f(u("uTexel"), 1 / this.simW, 1 / this.simH));
    }

    // Media
    if (this.media instanceof HTMLVideoElement) {
      if (this.onVideoFrame ? this.videoDirty : !this.media.paused) {
        this.videoDirty = false;
        this.uploadMedia();
      }
    }

    // Render to screen
    const canvas = gl.canvas as HTMLCanvasElement;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, canvas.width, canvas.height);
    const { p, u } = this.render;
    gl.useProgram(p);
    this.bindTex(0, this.state[this.current].tex, u("uState"));
    this.bindTex(1, this.mediaTex, u("uMedia"));
    this.bindTex(2, this.titleTex, u("uTitle"));
    gl.uniform2f(u("uSimTexel"), 1 / this.simW, 1 / this.simH);
    gl.uniform4fv(u("uCover"), this.cover());
    gl.uniform1f(u("uZoom"), zoom);
    gl.uniform1f(u("uReveal"), reveal);
    gl.uniform1f(u("uAspect"), this.cssW / this.cssH);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  /** Like CSS object-fit: cover with object-position = focus. */
  private cover() {
    const [mw, mh] = this.mediaSize();
    const canvasAspect = this.cssW / this.cssH;
    const mediaAspect = mw / mh;
    let sx = 1;
    let sy = 1;
    if (canvasAspect > mediaAspect) sy = mediaAspect / canvasAspect;
    else sx = canvasAspect / mediaAspect;
    const [fx, fy] = this.focus;
    return [fx * (1 - sx) + sx / 2, (1 - fy) * (1 - sy) + sy / 2, sx, sy];
  }

  private applyDrops() {
    const gl = this.gl;
    while (this.drops.length) {
      const batch = this.drops.splice(0, MAX_DROPS);
      this.pass(this.dropper, (u) => {
        gl.uniform4fv(u("uDrops"), batch.flat());
        gl.uniform1i(u("uCount"), batch.length);
        gl.uniform1f(u("uAspect"), this.cssW / this.cssH);
      });
    }
  }

  /** Run one simulation shader from the current state into the other buffer. */
  private pass(prog: ReturnType<typeof program>, setUniforms: (u: (n: string) => WebGLUniformLocation | null) => void) {
    const gl = this.gl;
    const src = this.state[this.current];
    const dst = this.state[1 - this.current];
    gl.bindFramebuffer(gl.FRAMEBUFFER, dst.fbo);
    gl.useProgram(prog.p);
    this.bindTex(0, src.tex, prog.u("uState"));
    setUniforms(prog.u);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    this.current = 1 - this.current;
  }

  private bindTex(unit: number, tex: WebGLTexture, loc: WebGLUniformLocation | null) {
    const gl = this.gl;
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1i(loc, unit);
  }
}
