"use client";

import { gsap } from "gsap";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import type { Token } from "@/content/site";
import { attention } from "@/lib/attention";
import { useReducedMotion } from "@/lib/use-reduced-motion";

const STEP_MS = 2500;
const EASE_S = 0.25;
const FADED = 0.6; // ink at 60% on paper is 4.9:1, still AA
const QUIET = 0.15; // cells outside the active row stay blank up to this weight

/** A weight as a share of its row's strongest, so every row reaches full strength somewhere. */
const strength = (row: number[], i: number) => row[i] / Math.max(...row);

/** `token` gives a design token as a color: its value for the canvas, a CSS variable for the SVG. */
const palette = (token: (name: string) => string) => {
  const mix = (from: string, to: string, amount: number) =>
    `color-mix(in oklab, ${token(from)}, ${token(to)} ${(amount * 100).toFixed(1)}%)`;
  return {
    hairline: token("hairline"),
    faint: mix("paper", "hairline", 0.6),
    lit: (row: number[], i: number) => mix("ramp-1", "cobalt", strength(row, i)),
  };
};

export function AttentionMap({ tokens, label }: { tokens: readonly Token[]; label: string }) {
  const count = tokens.length;
  const weights = useMemo(() => attention(tokens.map((t) => t.vector)), [tokens]);

  const reduced = useReducedMotion();
  const [picked, setPicked] = useState<number>(); // undefined until the cycle or the visitor moves on
  const [held, setHeld] = useState(false); // a pointer, a tap or keyboard focus holds the cycle
  const [visible, setVisible] = useState(false);
  const [drawn, setDrawn] = useState(false);
  const active = picked ?? (reduced ? Math.floor(count / 2) : 0);

  const grid = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const levels = useRef<number[]>(tokens.map((_, i) => (i === 0 ? 1 : 0))); // how lit each row is, 0 to 1
  const paint = useRef(() => {});

  useEffect(() => {
    const painter = createPainter(canvas.current!, weights);
    paint.current = () => painter.draw(levels.current);
    const resize = new ResizeObserver(() => {
      painter.measure();
      paint.current();
      setDrawn(true);
    });
    resize.observe(grid.current!);
    return () => resize.disconnect();
  }, [weights]);

  useEffect(() => {
    const rows = levels.current;
    if (reduced) {
      rows.fill(0)[active] = 1;
      return paint.current();
    }
    // The new row fills faster than the old one empties, so at least one is always cobalt.
    const fade = gsap.timeline({ defaults: { duration: EASE_S }, onUpdate: () => paint.current() });
    rows.forEach((_, i) => {
      fade.to(rows, i === active ? { [i]: 1, ease: "power3.out" } : { [i]: 0, ease: "power2.in" }, 0);
    });
    return () => {
      fade.kill();
    };
  }, [active, reduced]);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
      if (!entry.isIntersecting) setHeld(false);
    });
    observer.observe(grid.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduced || held || !visible) return;
    const timer = setTimeout(() => setPicked((active + 1) % count), STEP_MS);
    return () => clearTimeout(timer);
  }, [active, held, visible, reduced, count]);

  const pick = (i: number) => {
    setPicked(i);
    setHeld(true);
  };
  const tap = (i: number) => (held && i === active ? setHeld(false) : pick(i)); // tap again to let go
  const rowAt = (e: PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    return gsap.utils.clamp(0, count - 1, Math.floor(((e.clientY - box.top) / box.height) * count));
  };
  const onKeyDown = (e: KeyboardEvent) => {
    const next = { ArrowRight: active + 1, ArrowLeft: active - 1, Home: 0, End: count - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    pick((next + count) % count);
  };

  return (
    <div
      data-intro="map"
      className="wide mt-8 sm:mt-12"
      onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
    >
      <div ref={grid} className="attention-grid" style={{ "--words": count } as CSSProperties}>
        <canvas ref={canvas} aria-hidden="true" />
        {!drawn && <FirstFrame weights={weights} />}
        <div
          role="slider"
          tabIndex={0}
          aria-label={label}
          aria-valuemin={1}
          aria-valuemax={count}
          aria-valuenow={active + 1}
          aria-valuetext={tokens[active].word}
          onKeyDown={onKeyDown}
          onMouseDown={(e) => e.preventDefault()} // only the keyboard focuses it, so a later tap never causes a blur
          onFocus={() => pick(active)}
          onBlur={() => setHeld(false)}
          onPointerMove={(e) => e.pointerType === "mouse" && pick(rowAt(e))}
          onPointerUp={(e) => e.pointerType !== "mouse" && tap(rowAt(e))}
        />
      </div>
      <p className="mt-2 sm:mt-4 text-balance font-serif text-tagline sm:text-[min(3.5vw,2rem)]">
        {tokens.map(({ word }, i) => [
          <span
            key={i}
            className="attention-word"
            data-active={i === active || undefined}
            // Rounded, so every browser agrees with the HTML from the build.
            style={{ opacity: i === active ? 1 : (FADED + (1 - FADED) * strength(weights[active], i)).toFixed(3) }}
            onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}
            onPointerUp={(e) => e.pointerType !== "mouse" && tap(i)}
          >
            {word}
          </span>,
          " ",
        ])}
      </p>
    </div>
  );
}

/** The grid with its first row lit, in the HTML itself: phones show it before the scripts arrive. */
function FirstFrame({ weights }: { weights: number[][] }) {
  const { hairline, faint, lit } = palette((name) => `var(--color-${name})`);
  return (
    <svg aria-hidden="true" className="absolute inset-0 size-full">
      <g transform="translate(.5 .5)" style={{ stroke: hairline }}>
        {weights.map((row, i) =>
          row.map((weight, j) => (
            <rect
              key={`${i} ${j}`}
              x={`${j}em`}
              y={`${i}em`}
              width="1em"
              height="1em"
              style={{ fill: i === 0 ? lit(row, j) : weight > QUIET ? faint : "none" }}
            />
          )),
        )}
      </g>
    </svg>
  );
}

/** Draws the grid as a hairline table, with the lit rows on top. */
function createPainter(canvas: HTMLCanvasElement, weights: number[][]) {
  const context = canvas.getContext("2d")!;
  const style = getComputedStyle(canvas);
  const { hairline, faint, lit } = palette((name) => style.getPropertyValue(`--color-${name}`));
  const litRows = weights.map((row) => row.map((_, i) => lit(row, i)));
  const count = weights.length;

  // In screen pixels, rounded. The canvas gets exactly the size they add up to, so edges stay crisp at any pixel ratio.
  let hair = 1;
  let cell = 0;

  function measure() {
    const ratio = window.devicePixelRatio;
    hair = Math.max(1, Math.round(ratio));
    cell = Math.round(parseFloat(style.fontSize) * ratio);
    canvas.width = canvas.height = count * cell + hair;
    canvas.style.width = `${canvas.width / ratio}px`;
  }

  function fillCell(row: number, column: number, color: string) {
    context.fillStyle = color;
    context.fillRect(column * cell + hair, row * cell + hair, cell - hair, cell - hair);
  }

  function draw(levels: number[]) {
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = hairline;
    for (let i = 0; i <= count; i++) {
      context.fillRect(i * cell, 0, hair, canvas.height);
      context.fillRect(0, i * cell, canvas.width, hair);
    }
    weights.forEach((row, i) => row.forEach((w, j) => w > QUIET && fillCell(i, j, faint)));

    levels.forEach((level, row) => {
      if (level === 0) return;
      context.globalAlpha = level;
      litRows[row].forEach((color, column) => fillCell(row, column, color));
      context.globalAlpha = 1;
    });
  }

  return { measure, draw };
}
