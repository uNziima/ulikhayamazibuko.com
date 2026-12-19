"use client";

import { useEffect, useRef, useState } from "react";
import { stickers } from "@/content/about";
import { RailSection } from "../PaperFlow";
import { ToolMark } from "../ToolIcons";

const looks = {
  clay: "bg-clay text-paper",
  ink: "bg-ink text-paper",
  outline: "bg-paper text-ink shadow-[inset_0_0_0_1.5px_var(--color-ink)]",
  sand: "bg-[#E9E2D3] text-ink",
  "clay-outline": "bg-paper text-clay-dark shadow-[inset_0_0_0_1.5px_var(--color-clay)]",
} as const;
const radii = ["rounded-xl", "rounded-full", "rounded-[6px_18px_6px_18px]", "rounded-xl", "rounded-[18px]"];

type Body = { el: HTMLElement; w: number; h: number; x: number; y: number; vx: number; vy: number; rot: number };

// "Things I use and love": stickers that drop into a drawer when it scrolls
// into view and can be dragged, thrown and shaken. The physics is small and
// hand-written: gravity, box collisions, walls, and it sleeps once still.
// With reduced motion, or before it starts, the stickers are a plain list.
export function StickerTray() {
  const trayRef = useRef<HTMLUListElement>(null);
  const [live, setLive] = useState(false);
  const sim = useRef<{ bodies: Body[] | null; raf: number | null; drag: Body | null; W: number; H: number; off: { x: number; y: number }; last: { x: number; y: number } }>({
    bodies: null,
    raf: null,
    drag: null,
    W: 0,
    H: 0,
    off: { x: 0, y: 0 },
    last: { x: 0, y: 0 },
  });

  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const run = () => {
    const s = sim.current;
    if (s.raf !== null || !s.bodies) return;
    let calm = 0;
    const step = () => {
      const B = s.bodies;
      if (!B) {
        s.raf = null;
        return;
      }
      const { W, H } = s;
      for (const b of B) {
        if (b === s.drag) continue;
        b.vy += 0.55;
        b.vx *= 0.992;
        b.x += b.vx;
        b.y += b.vy;
      }
      for (let it = 0; it < 4; it++) {
        for (let i = 0; i < B.length; i++)
          for (let j = i + 1; j < B.length; j++) {
            const a = B[i];
            const c = B[j];
            const ox = Math.min(a.x + a.w, c.x + c.w) - Math.max(a.x, c.x);
            const oy = Math.min(a.y + a.h, c.y + c.h) - Math.max(a.y, c.y);
            if (ox <= 0 || oy <= 0) continue;
            const am = a === s.drag ? 0 : 1;
            const cm = c === s.drag ? 0 : 1;
            const t = am + cm || 1;
            if (oy < ox) {
              const dir = a.y < c.y ? -1 : 1;
              a.y += (dir * oy * am) / t;
              c.y -= (dir * oy * cm) / t;
              const v = (a.vy + c.vy) / 2;
              if (am) a.vy = v * 0.6;
              if (cm) c.vy = v * 0.6;
              if (am) a.vx *= 0.9;
              if (cm) c.vx *= 0.9;
            } else {
              const dir = a.x < c.x ? -1 : 1;
              a.x += (dir * ox * am) / t;
              c.x -= (dir * ox * cm) / t;
              const v = (a.vx + c.vx) / 2;
              if (am) a.vx = v * 0.5;
              if (cm) c.vx = v * 0.5;
            }
          }
        for (const b of B) {
          if (b.y + b.h > H) {
            b.y = H - b.h;
            if (b.vy > 0) b.vy *= -0.2;
            b.vx *= 0.88;
          }
          if (b.x < 0) {
            b.x = 0;
            b.vx = Math.abs(b.vx) * 0.4;
          }
          if (b.x + b.w > W) {
            b.x = W - b.w;
            b.vx = -Math.abs(b.vx) * 0.4;
          }
        }
      }
      let energy = 0;
      for (const b of B) {
        energy += Math.abs(b.vx) + Math.abs(b.vy);
        const target = Math.max(-14, Math.min(14, b.vx * 4));
        b.rot += (target - b.rot) * 0.08;
        b.el.style.transform = `translate(${b.x.toFixed(1)}px,${b.y.toFixed(1)}px) rotate(${b.rot.toFixed(1)}deg)`;
      }
      calm = energy / B.length < 0.08 && !s.drag ? calm + 1 : 0;
      s.raf = calm > 45 ? null : requestAnimationFrame(step);
    };
    s.raf = requestAnimationFrame(step);
  };

  const start = () => {
    if (reducedMotion()) return;
    setLive(true);
    // Wait a frame for the stickers to switch to absolute positioning, then measure
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const tray = trayRef.current;
        if (!tray) return;
        const s = sim.current;
        s.W = tray.clientWidth;
        s.H = tray.clientHeight - 2;
        s.bodies = Array.from(tray.querySelectorAll<HTMLElement>("[data-sticker]")).map((el, i) => ({
          el,
          w: el.offsetWidth,
          h: el.offsetHeight,
          x: Math.random() * Math.max(1, s.W - el.offsetWidth),
          y: -60 - i * 46 - Math.random() * 40,
          vx: (Math.random() - 0.5) * 3,
          vy: 0,
          rot: (Math.random() - 0.5) * 24,
        }));
        run();
      }),
    );
  };

  const shake = () => {
    const s = sim.current;
    if (!s.bodies) {
      start();
      return;
    }
    s.bodies.forEach((b) => {
      b.vy = -8 - Math.random() * 10;
      b.vx = (Math.random() - 0.5) * 16;
    });
    run();
  };

  useEffect(() => {
    const s = sim.current;
    const tray = trayRef.current;
    if (!tray) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          start();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(tray);

    const onMove = (e: PointerEvent) => {
      const b = s.drag;
      if (!b) return;
      const r = tray.getBoundingClientRect();
      b.vx = (e.clientX - s.last.x) * 0.9;
      b.vy = (e.clientY - s.last.y) * 0.9;
      b.x = Math.max(0, Math.min(s.W - b.w, e.clientX - r.left - s.off.x));
      b.y = Math.max(-200, Math.min(s.H - b.h, e.clientY - r.top - s.off.y));
      s.last = { x: e.clientX, y: e.clientY };
    };
    const onUp = () => {
      s.drag = null;
    };
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMotion = () => {
      if (motion.matches) {
        if (s.raf !== null) cancelAnimationFrame(s.raf);
        s.raf = null;
        s.bodies = null;
        setLive(false);
      }
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    motion.addEventListener("change", onMotion);
    return () => {
      io.disconnect();
      if (s.raf !== null) cancelAnimationFrame(s.raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      motion.removeEventListener("change", onMotion);
    };
    // start() only reads refs, so it is safe to set this up once
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const grab = (e: React.PointerEvent<HTMLElement>) => {
    const s = sim.current;
    const b = s.bodies?.find((x) => x.el === e.currentTarget);
    const tray = trayRef.current;
    if (!b || !tray) return;
    const r = tray.getBoundingClientRect();
    s.drag = b;
    s.off = { x: e.clientX - r.left - b.x, y: e.clientY - r.top - b.y };
    s.last = { x: e.clientX, y: e.clientY };
    e.preventDefault();
    run();
  };

  const shakeButton = (
    <button
      type="button"
      onClick={shake}
      aria-label="Shake the stickers"
      className="inline-flex size-11 flex-none cursor-pointer items-center justify-center gap-2 rounded-full border border-stone bg-paper text-[0.9375rem] font-medium text-ink motion-reduce:hidden lg:w-auto lg:px-4"
    >
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14.5 6.5A6 6 0 0 0 3.6 5M3.5 11.5A6 6 0 0 0 14.4 13M3.5 2v3.5H7M14.5 16v-3.5H11" />
      </svg>
      <span className="hidden lg:inline">Shake</span>
    </button>
  );

  return (
    <RailSection id="love" title="Things I use and love" action={shakeButton}>
      <ul
        ref={trayRef}
        aria-label="Things I use and love"
        className={`relative mt-4 border-b-2 border-stone lg:mt-6 ${live ? "h-[520px] overflow-hidden lg:h-[420px]" : "flex flex-wrap gap-2.5 pb-6"}`}
      >
        {stickers.map((k, i) => (
          <li
            key={k.label}
            data-sticker
            onPointerDown={live ? grab : undefined}
            className={`inline-flex items-center gap-2 px-[13px] py-2 font-display text-sm leading-[1.1] font-semibold tracking-[-0.01em] whitespace-nowrap select-none lg:px-4 lg:py-2.5 lg:text-base ${looks[k.look]} ${radii[(i * 3) % 5]} ${
              live ? "absolute top-0 left-0 m-0 cursor-grab touch-none will-change-transform active:cursor-grabbing" : ""
            }`}
          >
            {k.tool && <ToolMark tool={k.tool} size={16} />}
            {k.label}
          </li>
        ))}
      </ul>
    </RailSection>
  );
}
