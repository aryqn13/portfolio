import { useEffect, useRef } from "react";
import { useContent } from "../context/content";

/**
 * THE MASTHEAD.
 *
 * A quiet strip: the lowercase wordmark "[aryan's archive]." bottom left
 * with the minimi cat sitting after its full stop, and a few things the
 * owner likes (the RUAB oval, A24, Breaking Bad, The Strokes badge, a pixel
 * CD) kept to the right of the wordmark, printed as a fine grid of small
 * square dots in the bar's blues. One goldfish swims through everything,
 * the wordmark included. Dots, not characters. Sizes follow the strip's
 * height, which grows on wide screens.
 *
 * HOW. The sprites are ink-only PNGs (alpha = ink) in public/images/cover/.
 * Every frame they are composited onto a small offscreen canvas at 2x2
 * subsamples per grid cell; each cell's ink is thresholded against a 4x4
 * Bayer matrix and, if it passes, becomes one small square dot: dark blue
 * where the ink is heavy, light blue where it is a mid tone.
 *
 * Interaction: the disc spins and the fish swims and flees the
 * pointer; dots near the pointer swell; a click spins everything up and
 * sends the fish darting. ~30fps, paused offscreen, still under prefers-reduced-motion.
 */

const SUB = 2; // subsamples per grid cell, each axis
const DENSE = "#3b5998";
const LIGHT = "#8b9dc3";
const BAYER4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

const SRC = {
  ruab: "/images/cover/ruab.png",
  strokes: "/images/cover/strokes.png",
  disc: "/images/cover/cd-disc.png",
  note: "/images/cover/cd-note.png",
  minimi: "/images/cover/minimi.png",
  a24: "/images/cover/a24.png",
  bb: "/images/cover/breaking-bad.png",
  fish: "/images/cover/fish-1.png",
} as const;
type SpriteKey = keyof typeof SRC;
/** The goldfish sprite faces left. */
const FISH_NATIVE = Math.PI;

const load = (src: string) =>
  new Promise<HTMLImageElement>((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.src = src;
  });

export function Cover() {
  const { profile } = useContent();
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const dartRef = useRef<() => void>(() => {});

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    const off = document.createElement("canvas");
    const octx = off.getContext("2d", { willReadFrequently: true });
    if (!ctx || !octx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cancelled = false;

    let W = 0;
    let H = 0;
    let pitch = 2;
    let dpr = 1;
    let cols = 0;
    let rows = 0;

    const pointer = { x: -9999, y: -9999, on: false };
    let visible = false;
    let raf = 0;
    let lastFrame = 0;
    let lastTick = 0;

    const imgs: Partial<Record<SpriteKey, HTMLImageElement>> = {};
    const disc = { angle: 0, boost: 0 };
    /** Where the wordmark's full stop ends, so the minimi cat can sit there. */
    const word = { right: 0, base: 0, size: 0 };
    const fish = { x: 0, y: 0, heading: Math.PI * 0.96, speed: 18, boost: 0, phase: 0.7, size: 70 };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = wrap.clientWidth;
      H = wrap.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = `${W}px`;
      canvas.style.height = `${H}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pitch = 2;
      cols = Math.ceil(W / pitch);
      rows = Math.ceil(H / pitch);
      off.width = cols * SUB;
      off.height = rows * SUB;
      fish.size = W < 520 ? 52 : 70 * (H / 170);
      const wr = wordRef.current?.getBoundingClientRect();
      const cr = wrap.getBoundingClientRect();
      if (wr && cr.width) {
        // rects are in zoomed px on big screens (html zoom); the canvas is not
        const z = W / cr.width;
        word.right = (wr.right - cr.left) * z;
        word.size = wr.height * z;
        word.base = (wr.bottom - cr.top - wr.height * 0.2) * z;
      }
    };

    const place = () => {
      fish.x = W * 0.36;
      fish.y = H * 0.3;
    };

    const step = (now: number) => {
      const dt = lastTick ? Math.min(0.05, (now - lastTick) / 1000) : 0;
      lastTick = now;
      if (reduced) return;
      const t = now / 1000;

      disc.angle += (0.6 + disc.boost * 9) * dt;
      disc.boost *= 0.96;

      const f = fish;
      f.heading += Math.sin(t * 0.35 + f.phase) * 0.5 * dt + Math.sin(t * 0.9 + f.phase * 2) * 0.2 * dt;
      // keep it mostly level: drift back towards horizontal
      const level = Math.cos(f.heading) >= 0 ? 0 : Math.PI;
      f.heading += Math.atan2(Math.sin(level - f.heading), Math.cos(level - f.heading)) * 0.15 * dt;
      const dx = f.x - pointer.x;
      const dy = f.y - pointer.y;
      if (pointer.on && Math.hypot(dx, dy) < 90) {
        const away = Math.atan2(dy, dx);
        f.heading += Math.atan2(Math.sin(away - f.heading), Math.cos(away - f.heading)) * Math.min(1, dt * 6);
        f.boost = Math.max(f.boost, 1);
      }
      f.boost *= 0.97;
      const v = f.speed * (1 + f.boost * 2.5);
      f.x += Math.cos(f.heading) * v * dt;
      f.y += Math.sin(f.heading) * v * dt;
      const m = f.size;
      if (f.x < -m) f.x = W + m;
      if (f.x > W + m) f.x = -m;
      if (f.y < -m * 0.5) f.y = H + m * 0.5;
      if (f.y > H + m * 0.5) f.y = -m * 0.5;
    };

    const draw = (now: number) => {
      const t = reduced ? 0 : now / 1000;
      const narrow = W < 520;

      // composite the sprites at cell resolution
      octx.setTransform(1, 0, 0, 1, 0, 0);
      octx.clearRect(0, 0, off.width, off.height);
      octx.setTransform(SUB / pitch, 0, 0, SUB / pitch, 0, 0);

      /** Draw a sprite centred at (x, y), `w` css px wide. */
      const sprite = (key: SpriteKey, x: number, y: number, w: number, angle = 0, alpha = 1) => {
        const img = imgs[key];
        if (!img) return;
        const h = (w * img.height) / img.width;
        octx.save();
        octx.globalAlpha = alpha;
        octx.translate(x, y);
        octx.rotate(angle);
        octx.drawImage(img, -w / 2, -h / 2, w, h);
        octx.restore();
      };

      const bob = (k: number, amp: number) => (reduced ? 0 : Math.sin(t * 1.1 + k) * amp);

      /** Width for a sprite that may be at most `w` wide and `h` tall. */
      const fit = (key: SpriteKey, w: number, h: number) => {
        const img = imgs[key];
        return img ? Math.min(w, (h * img.width) / img.height) : w;
      };

      // the minimi cat sits on the wordmark's baseline, after the full stop
      let catRight = 0;
      if (word.size) {
        const cw = word.size * 1.1;
        const ch = cw * (276 / 360);
        sprite("minimi", word.right + cw * 0.58, word.base - ch / 2, cw);
        catRight = word.right + cw * 1.1;
      }

      if (narrow) {
        // a phone: a row of logos above the wordmark, Breaking Bad beside it
        sprite("ruab", W * 0.3, H * 0.28 + bob(0, 1), W * 0.46, 0.12);
        sprite("a24", W * 0.78, H * 0.26, fit("a24", W * 0.24, H * 0.3));
        if (catRight < W * 0.68) sprite("bb", W * 0.85, H * 0.72, fit("bb", W * 0.26, H * 0.42));
      } else {
        // the logos keep to the right of the wordmark; only the fish crosses it
        const k = H / 170; // everything grows with the strip on big screens
        const x0 = Math.max(W * 0.44, catRight + 24);
        const R = W - x0 - 10;
        const discW = fit("disc", R * 0.22, 104 * k);
        sprite("ruab", x0 + R * 0.22, H * 0.3 + bob(0, 1.5), fit("ruab", R * 0.42, 80 * k), 0.12);
        sprite("a24", x0 + R * 0.55, H * 0.26, fit("a24", R * 0.2, 46 * k));
        sprite("bb", x0 + R * 0.2, H * 0.73, fit("bb", R * 0.3, H * 0.4));
        sprite("strokes", x0 + R * 0.52, H * 0.72, fit("strokes", R * 0.2, 74 * k));
        sprite("disc", x0 + R * 0.87, H * 0.54, discW, disc.angle);
        sprite("note", x0 + R * 0.87 - discW * 0.62, H * 0.22 + bob(1, 3), discW * 0.36, Math.sin(t * 1.4) * 0.08);
      }
      const wiggle = reduced ? 0 : Math.sin(t * (5 + fish.boost * 8) + fish.phase) * 0.07;
      sprite("fish", fish.x, fish.y, fish.size, fish.heading - FISH_NATIVE + wiggle, 0.85);

      const data = octx.getImageData(0, 0, off.width, off.height).data;
      const ow = off.width;
      const dot = pitch * 0.78;

      ctx.clearRect(0, 0, W, H);
      for (const tone of [LIGHT, DENSE]) {
        ctx.fillStyle = tone;
        for (let r = 0; r < rows; r += 1) {
          for (let c = 0; c < cols; c += 1) {
            let a = 0;
            for (let j = 0; j < SUB; j += 1) {
              for (let i = 0; i < SUB; i += 1) a += data[((r * SUB + j) * ow + c * SUB + i) * 4 + 3];
            }
            a /= SUB * SUB * 255;
            // solid ink always prints, faint ink never; only mid tones are dithered
            if (a < BAYER4[(r & 3) * 4 + (c & 3)] * 0.6 + 0.2) continue;
            if ((a > 0.66 ? DENSE : LIGHT) !== tone) continue;
            const cx = (c + 0.5) * pitch;
            const cy = (r + 0.5) * pitch;
            let size = dot;
            if (pointer.on) {
              const d = Math.hypot(cx - pointer.x, cy - pointer.y);
              size *= 1 + 0.6 * Math.exp(-(d * d) / (2 * 22 * 22));
            }
            // snapped to device pixels, so the small dots stay crisp
            const px = Math.max(1, Math.round(size * dpr)) / dpr;
            ctx.fillRect(Math.round((cx - size / 2) * dpr) / dpr, Math.round((cy - size / 2) * dpr) / dpr, px, px);
          }
        }
      }
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible || cancelled) return;
      if (now - lastFrame >= 33) {
        step(now);
        lastFrame = now;
        draw(now);
      }
      if (!reduced) raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    dartRef.current = () => {
      disc.boost = 1.2;
      fish.boost = 1.5;
      fish.heading += (Math.random() - 0.5) * 1.6;
      kick();
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const z = rect.width ? W / rect.width : 1;
      pointer.x = (e.clientX - rect.left) * z;
      pointer.y = (e.clientY - rect.top) * z;
      pointer.on = true;
      if (reduced) draw(performance.now());
    };
    const onLeave = () => {
      pointer.on = false;
      if (reduced) draw(performance.now());
    };

    resize();
    place();

    const keys = Object.keys(SRC) as SpriteKey[];
    Promise.all(keys.map((k) => load(SRC[k]))).then((loaded) => {
      if (cancelled) return;
      loaded.forEach((img, i) => {
        imgs[keys[i]] = img;
      });
      draw(performance.now());
    });

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) kick();
    });
    io.observe(wrap);

    const ro = new ResizeObserver(() => {
      resize();
      draw(performance.now());
    });
    ro.observe(wrap);
    // the wordmark's width moves when its webfont lands
    if (wordRef.current) ro.observe(wordRef.current);

    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);

    return () => {
      cancelled = true;
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      aria-label="Masthead"
      className="relative overflow-hidden border"
      style={{ borderColor: "var(--edge-hi)", background: "#f7f8fb" }}
    >
      <div ref={wrapRef} className="relative h-[130px] select-none sm:h-[170px]">
        <button
          type="button"
          aria-label="Dot-printed masthead. Click to spin the disc and make the fish dart."
          onClick={() => dartRef.current()}
          className="absolute inset-0 block h-full w-full cursor-pointer"
        >
          <canvas ref={canvasRef} className="block" aria-hidden />
        </button>

        <div className="pointer-events-none absolute bottom-3 left-4 sm:bottom-4 sm:left-6">
          <p className="wordmark text-[clamp(24px,4.4vw,42px)]" style={{ color: "#111111" }}>
            <span ref={wordRef}>{`[${profile.name.toLowerCase()}'s archive].`}</span>
          </p>
          <p className="mt-1.5 hidden text-[11px] sm:block" style={{ color: "var(--grey)" }}>
            my little corner on the internet
          </p>
        </div>
      </div>
    </section>
  );
}
