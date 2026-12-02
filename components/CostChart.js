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

export default function CostChart() {
  const coords = POINTS.map((point, index) => ({
    ...point,
    x: xFor(index),
    y: yFor(point.cost),
  }));

  const linePath = coords
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");

  const areaPath = [
    `M ${coords[0].x} ${PAD.top + PLOT_H}`,
    ...coords.map((point) => `L ${point.x} ${point.y}`),
    `L ${coords.at(-1).x} ${PAD.top + PLOT_H}`,
    "Z",
  ].join(" ");

  const first = coords[0];
  const last = coords.at(-1);
  const yTicks = [0, 40, 80, 120];

  return (
    <svg
      className="chart"
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label="Gráfico do custo mensal de uma compra de R$ 120 caindo de R$ 120 no primeiro mês para R$ 2,50 em 48 meses"
    >
      <defs>
        <linearGradient id="costFade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {yTicks.map((tick) => {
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
            <text className="chart-axis" x={PAD.left - 12} y={y + 4} textAnchor="end">
              {tick === 0 ? "0" : formatBRL(tick)}
            </text>
          </g>
        );
      })}

      <path className="chart-area" d={areaPath} />
      <path className="chart-line" d={linePath} />

      {coords.map((point) => (
        <circle
          key={point.months}
          className="chart-dot"
          cx={point.x}
          cy={point.y}
          r="5.5"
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

      <text className="chart-callout chart-callout-accent" x={first.x + 14} y={first.y - 14}>
        {formatBRL(first.cost)} / mês
      </text>
      <text className="chart-callout" x={last.x - 8} y={last.y - 16} textAnchor="end">
        {formatBRL(last.cost)} / mês
      </text>
    </svg>
  );
}
