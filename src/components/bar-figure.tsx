"use client";

import { useRef } from "react";
import type { BarPanel } from "@/content/site";
import { useEnterAnimation } from "@/lib/use-enter-animation";

const ROW = 60; // one label and its bar
const BAR = 20;

const format = (value: number, unit: string) => value.toFixed(1) + unit;

/** Bars grow from zero. Their numbers count up and move along with the tips. */
const grow = (timeline: gsap.core.Timeline, chart: SVGSVGElement) => {
  const bars = chart.querySelectorAll("rect");
  const numbers = [...chart.querySelectorAll<SVGTextElement>("[data-value]")];
  const show = (share: number) =>
    numbers.forEach((n) => (n.textContent = format(Number(n.dataset.value) * share, n.dataset.unit!)));
  const count = { share: 0 };
  const pace = { duration: 0.9, ease: "power2.out" };
  show(0);
  timeline
    .from(bars, { scaleX: 0, transformOrigin: "0% 50%", ...pace })
    .from(numbers, { x: (i) => -bars[i].getBBox().width, ...pace }, 0)
    .to(count, { share: 1, onUpdate: () => show(count.share), ...pace }, 0);
  return () => show(1);
};

export function BarFigure({ panels }: { panels: readonly BarPanel[] }) {
  return (
    <div className="grid gap-12 p-5 sm:p-8 md:grid-cols-[3fr_2fr] md:gap-18">
      {panels.map((panel) => (
        <Panel key={panel.title} {...panel} />
      ))}
    </div>
  );
}

function Panel({ title, note, unit, max, bars }: BarPanel) {
  const chart = useRef<SVGSVGElement>(null);
  useEnterAnimation(chart, grow);
  const floor = bars.length * ROW;
  const summary = `${title}, ${note}. ${bars.map((bar) => `${bar.label}: ${format(bar.value, unit)}`).join(", ")}.`;
  return (
    // The padding on the right is room for the longest bar's number.
    <div className="pr-6">
      <p className="font-medium leading-snug">{title}</p>
      <p className="font-mono text-label tracking-normal text-secondary">{note}</p>
      <svg
        ref={chart}
        role="img"
        aria-label={summary}
        width="100%"
        height={floor + 24}
        className="mt-6 overflow-visible"
      >
        {bars.map(({ label, value, base }, i) => {
          const end = `${(value / max) * 100}%`;
          return (
            <g key={label}>
              <text y={i * ROW + 14} className="fill-ink text-note">
                {label}
              </text>
              <rect
                y={i * ROW + 24}
                width={end}
                height={BAR}
                className={base ? "fill-chart-grey" : "fill-cobalt"}
              />
              <text
                data-value={value}
                data-unit={unit}
                x={end}
                y={i * ROW + 24 + BAR / 2}
                dx="8"
                dominantBaseline="central"
                className="fill-ink font-mono text-note"
              >
                {format(value, unit)}
              </text>
            </g>
          );
        })}
        <line x2="100%" y1={floor + 0.5} y2={floor + 0.5} className="stroke-hairline-strong" />
        <text y={floor + 20} className="fill-secondary font-mono text-label">
          0
        </text>
        <text x="100%" y={floor + 20} textAnchor="end" className="fill-secondary font-mono text-label">
          {max + unit}
        </text>
      </svg>
    </div>
  );
}
