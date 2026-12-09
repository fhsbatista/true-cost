"use client";

import { startTransition, useCallback, useMemo, useRef, useState } from "react";

const POINTS = [
  { months: 1, cost: 120 },
  { months: 2, cost: 60 },
  { months: 3, cost: 40 },
  { months: 6, cost: 20 },
  { months: 12, cost: 10 },
  { months: 24, cost: 5 },
  { months: 36, cost: 3.33 },
  { months: 48, cost: 2.5 },
];

const WIDTH = 960;
const HEIGHT = 420;
const PAD = { top: 36, right: 36, bottom: 52, left: 64 };
const PLOT_W = WIDTH - PAD.left - PAD.right;
const PLOT_H = HEIGHT - PAD.top - PAD.bottom;
const MAX_COST = 120;
const MIN_COST = POINTS.at(-1).cost;
const Y_TICKS = [0, 40, 80, 120];

function xFor(index) {
  return PAD.left + (index / (POINTS.length - 1)) * PLOT_W;
}

function yFor(cost) {
  return PAD.top + (1 - cost / MAX_COST) * PLOT_H;
}

function formatBRL(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

function formatMonths(months) {
  if (months <= 1) return "dia da compra";
  const rounded = Number.isInteger(months) ? months : Number(months.toFixed(1));
  return `${rounded} ${rounded === 1 ? "mês" : "meses"}`;
}

function colorForCost(cost) {
  const t = 1 - (cost - MIN_COST) / (MAX_COST - MIN_COST);
  const clamped = Math.min(1, Math.max(0, t));

  if (clamped < 0.5) {
    return mixHex("#e23b3b", "#e6b422", clamped / 0.5);
  }

  return mixHex("#e6b422", "#41d298", (clamped - 0.5) / 0.5);
}

function mixHex(a, b, t) {
  const parse = (hex) => hex.match(/\w\w/g).map((part) => parseInt(part, 16));
  const [ar, ag, ab] = parse(a);
  const [br, bg, bb] = parse(b);
  const toHex = (value) => Math.round(value).toString(16).padStart(2, "0");

  return `#${toHex(ar + (br - ar) * t)}${toHex(ag + (bg - ag) * t)}${toHex(ab + (bb - ab) * t)}`;
}

function sampleAtX(coords, x) {
  const clampedX = Math.min(coords.at(-1).x, Math.max(coords[0].x, x));

  for (let index = 0; index < coords.length - 1; index += 1) {
    const left = coords[index];
    const right = coords[index + 1];

    if (clampedX >= left.x && clampedX <= right.x) {
      const progress = (clampedX - left.x) / (right.x - left.x || 1);
      const cost = left.cost + (right.cost - left.cost) * progress;
      const months = left.months + (right.months - left.months) * progress;

      return {
        x: clampedX,
        y: yFor(cost),
        cost,
        months,
        color: colorForCost(cost),
      };
    }
  }

  const last = coords.at(-1);
  return {
    x: last.x,
    y: last.y,
    cost: last.cost,
    months: last.months,
    color: colorForCost(last.cost),
  };
}

export default function CostChart() {
  const svgRef = useRef(null);
  const [tooltip, setTooltip] = useState(null);

  const coords = useMemo(
    () =>
      POINTS.map((point, index) => ({
        ...point,
        x: xFor(index),
        y: yFor(point.cost),
        color: colorForCost(point.cost),
      })),
    []
  );

  const linePath = useMemo(
    () =>
      coords
        .map(
          (point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
        )
        .join(" "),
    [coords]
  );

  const areaPath = useMemo(
    () =>
      [
        `M ${coords[0].x} ${PAD.top + PLOT_H}`,
        ...coords.map((point) => `L ${point.x} ${point.y}`),
        `L ${coords.at(-1).x} ${PAD.top + PLOT_H}`,
        "Z",
      ].join(" "),
    [coords]
  );

  const first = coords[0];
  const last = coords.at(-1);

  const updateTooltip = useCallback(
    (clientX, clientY) => {
      const svg = svgRef.current;
      if (!svg) return;

      const point = svg.createSVGPoint();
      point.x = clientX;
      point.y = clientY;
      const cursor = point.matrixTransform(svg.getScreenCTM().inverse());
      const sample = sampleAtX(coords, cursor.x);
      const rect = svg.getBoundingClientRect();

      startTransition(() => {
        setTooltip({
          ...sample,
          left: (sample.x / WIDTH) * rect.width,
          top: (sample.y / HEIGHT) * rect.height,
        });
      });
    },
    [coords]
  );

  const clearTooltip = useCallback(() => setTooltip(null), []);

  return (
    <div className="chart-wrap">
      <svg
        ref={svgRef}
        className="chart"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label="Gráfico do custo mensal de uma compra de R$ 120 caindo de R$ 120 no primeiro mês para R$ 2,50 em 48 meses"
        onMouseLeave={clearTooltip}
      >
        <defs>
          <linearGradient id="costLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#e23b3b" />
            <stop offset="45%" stopColor="#e6b422" />
            <stop offset="100%" stopColor="#41d298" />
          </linearGradient>
          <linearGradient id="costFade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#e23b3b" stopOpacity="0.2" />
            <stop offset="45%" stopColor="#e6b422" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#41d298" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        {Y_TICKS.map((tick) => {
          const y = yFor(tick);
          return (
            <g key={tick}>
              <line
                className="chart-grid"
                x1={PAD.left}
                x2={WIDTH - PAD.right}
                y1={y}
                y2={y}
              />
              <text
                className="chart-axis"
                x={PAD.left - 12}
                y={y + 4}
                textAnchor="end"
              >
                {tick === 0 ? "0" : formatBRL(tick)}
              </text>
            </g>
          );
        })}

        <path className="chart-area" d={areaPath} />
        <path className="chart-line" d={linePath} />
        <rect
          className="chart-hit-area"
          x={PAD.left}
          y={PAD.top}
          width={PLOT_W}
          height={PLOT_H}
          fill="transparent"
          onMouseMove={(event) => updateTooltip(event.clientX, event.clientY)}
        />
        <path className="chart-hit" d={linePath} />

        {coords.map((point) => (
          <circle
            key={point.months}
            className="chart-dot"
            cx={point.x}
            cy={point.y}
            r="5.5"
            stroke={point.color}
          />
        ))}

        {coords.map((point) => (
          <text
            key={`label-${point.months}`}
            className="chart-axis"
            x={point.x}
            y={HEIGHT - 18}
            textAnchor="middle"
          >
            {point.months === 1 ? "compra" : `${point.months}m`}
          </text>
        ))}

        <text
          className="chart-callout"
          x={first.x + 14}
          y={first.y - 14}
          fill={first.color}
        >
          {formatBRL(first.cost)} / mês
        </text>
        <text
          className="chart-callout"
          x={last.x - 8}
          y={last.y - 16}
          textAnchor="end"
          fill={last.color}
        >
          {formatBRL(last.cost)} / mês
        </text>

        {tooltip ? (
          <g pointerEvents="none">
            <line
              className="chart-guide"
              x1={tooltip.x}
              x2={tooltip.x}
              y1={PAD.top}
              y2={PAD.top + PLOT_H}
            />
            <circle
              className="chart-active-dot"
              cx={tooltip.x}
              cy={tooltip.y}
              r="6.5"
              stroke={tooltip.color}
            />
          </g>
        ) : null}
      </svg>

      {tooltip ? (
        <div
          className="chart-tooltip"
          style={{ left: tooltip.left, top: tooltip.top }}
          role="status"
        >
          <strong>{formatBRL(tooltip.cost)} / mês</strong>
          <span>{formatMonths(tooltip.months)}</span>
        </div>
      ) : null}
    </div>
  );
}
