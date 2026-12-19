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

const BEGIN_MS = 1200; // once the title and metadata have landed
const STEP_MS = 2500;
const EASE_S = 0.25;
const FADED = 0.6; // ink at 60% on paper is 4.9:1, still AA
const QUIET = 0.15; // cells outside the active row stay blank up to this weight

/** A weight as a share of its row's strongest, so every row reaches full strength somewhere. */
const strength = (row: number[], i: number) => row[i] / Math.max(...row);

export function AttentionMap({ tokens, label }: { tokens: readonly Token[]; label: string }) {
  const count = tokens.length;
  const weights = useMemo(() => attention(tokens.map((t) => t.vector)), [tokens]);

  const reduced = useReducedMotion();
  const [picked, setPicked] = useState(-1); // -1: nothing lit yet
  const [held, setHeld] = useState(false); // a pointer, a tap or keyboard focus holds the cycle
  const [visible, setVisible] = useState(false);
  const active = picked < 0 && reduced ? Math.floor(count / 2) : picked;

  const grid = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const sentence = useRef<HTMLParagraphElement>(null);
  const levels = useRef<number[]>(tokens.map(() => 0)); // how lit each row is, 0 to 1
  const paint = useRef(() => {});

  useEffect(() => {
    const painter = createPainter(canvas.current!, sentence.current!, weights);
    paint.current = () => painter.draw(levels.current);
    const layout = () => {
      painter.measure();
      paint.current();
    };
    const resize = new ResizeObserver(layout);
    resize.observe(canvas.current!);
    resize.observe(sentence.current!);
    document.fonts.ready.then(layout); // word positions move when the web font arrives
    return () => resize.disconnect();
  }, [weights]);

  useEffect(() => {
    const target = levels.current.map((_, i) => (i === active ? 1 : 0));
    const tween = gsap.to(levels.current, {
      endArray: target,
      duration: reduced ? 0 : EASE_S,
      ease: "power2.out",
      onUpdate: () => paint.current(),
    });
    return () => {
      tween.kill();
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
    const timer = setTimeout(() => setPicked((i) => (i + 1) % count), picked < 0 ? BEGIN_MS : STEP_MS);
    return () => clearTimeout(timer);
  }, [picked, held, visible, reduced, count]);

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
      className="wide mt-8 sm:mt-12"
      onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
    >
      <div ref={grid} className="attention-grid" style={{ "--words": count } as CSSProperties}>
        <canvas ref={canvas} aria-hidden="true" />
        <div
          role="slider"
          tabIndex={0}
          aria-label={label}
          aria-valuemin={1}
          aria-valuemax={count}
          aria-valuenow={Math.max(active, 0) + 1}
          aria-valuetext={tokens[Math.max(active, 0)].word}
          onKeyDown={onKeyDown}
          onMouseDown={(e) => e.preventDefault()} // only the keyboard focuses it, so a later tap never causes a blur
          onFocus={() => pick(Math.max(active, 0))}
          onBlur={() => setHeld(false)}
          onPointerMove={(e) => e.pointerType === "mouse" && pick(rowAt(e))}
          onPointerUp={(e) => e.pointerType !== "mouse" && tap(rowAt(e))}
        />
      </div>
      <p ref={sentence} className="mt-2 text-balance font-serif text-tagline sm:text-[min(3.5vw,2rem)]">
        {tokens.map(({ word }, i) => [
          <span
            key={i}
            className="attention-word"
            data-active={i === active || undefined}
            style={{ opacity: active < 0 || i === active ? 1 : FADED + (1 - FADED) * strength(weights[active], i) }}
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

/** Draws the grid as a hairline table and, when the canvas is taller than it, a line from each column to its word. */
function createPainter(canvas: HTMLCanvasElement, sentence: HTMLElement, weights: number[][]) {
  const context = canvas.getContext("2d")!;
  const style = getComputedStyle(canvas);
  const token = (name: string) => style.getPropertyValue(`--color-${name}`);
  const mix = (from: string, to: string, amount: number) =>
    `color-mix(in oklab, ${token(from)}, ${token(to)} ${(amount * 100).toFixed(1)}%)`;
  const hairline = token("hairline");
  const faint = mix("paper", "hairline", 0.6);
  const lit = weights.map((row) => row.map((_, i) => mix("ramp-1", "cobalt", strength(row, i))));
  const count = weights.length;

  // All in device pixels, rounded, so edges stay crisp at any pixel ratio.
  let hair = 1;
  let cell = 0;
  let lines: Path2D[] = [];

  function measure() {
    const box = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio;
    canvas.width = Math.round(box.width * ratio);
    canvas.height = Math.round(box.height * ratio);
    hair = Math.max(1, Math.round(ratio));
    cell = Math.round(parseFloat(style.fontSize) * ratio);
    const top = count * cell + hair;
    // One level per line, the last column's highest, so the lines never cross.
    const level = (i: number) => top + 3 * hair * (count - i) + hair / 2;
    const center = (x: number) => Math.round(x) + hair / 2;
    lines =
      canvas.height - top > cell
        ? Array.from(sentence.children, (word, i) => {
            const { left, width } = word.getBoundingClientRect();
            const from = center((i + 0.5) * cell);
            const to = center((left + width / 2 - box.left) * ratio);
            return new Path2D(`M${from} ${top}V${level(i)}H${to}V${canvas.height}`);
          })
        : [];
  }

  function fillCell(row: number, column: number, color: string) {
    context.fillStyle = color;
    context.fillRect(column * cell + hair, row * cell + hair, cell - hair, cell - hair);
  }

  function draw(levels: number[]) {
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.lineWidth = hair;
    context.fillStyle = context.strokeStyle = hairline;
    const size = count * cell + hair;
    for (let i = 0; i <= count; i++) {
      context.fillRect(i * cell, 0, hair, size);
      context.fillRect(0, i * cell, size, hair);
    }
    lines.forEach((line) => context.stroke(line));
    weights.forEach((row, i) => row.forEach((w, j) => w > QUIET && fillCell(i, j, faint)));

    levels.forEach((level, row) => {
      if (level === 0) return;
      context.globalAlpha = level;
      lit[row].forEach((color, column) => {
        fillCell(row, column, color);
        context.strokeStyle = color;
        if (lines.length) context.stroke(lines[column]);
      });
      context.globalAlpha = 1;
    });
  }

  return { measure, draw };
}
