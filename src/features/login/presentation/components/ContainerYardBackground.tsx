type Tone = 'dark' | 'mid' | 'accent';
type Feet = 20 | 40;
type Slot = [feet: Feet, tone: Tone];

const GAP = 14;
const WIDTH = 110;
const LENGTH: Record<Feet, number> = { 40: 520, 20: (520 - GAP) / 2 };

const TONE_CLASS: Record<Tone, string> = {
  dark: 'fill-brand-800',
  mid: 'fill-brand-700',
  accent: 'fill-brand-500',
};

// Patio visto desde arriba: bloques de dos filas separados por carriles.
const ROWS: { x: number; y: number; slots: Slot[] }[] = [
  { x: -240, y: -244, slots: [[40, 'dark'], [40, 'mid'], [20, 'dark'], [40, 'mid'], [40, 'accent'], [20, 'dark'], [40, 'mid']] },
  { x: -380, y: -120, slots: [[40, 'mid'], [40, 'dark'], [40, 'mid'], [20, 'accent'], [40, 'dark'], [20, 'mid'], [40, 'dark']] },
  { x: -300, y: 164, slots: [[20, 'dark'], [40, 'accent'], [40, 'dark'], [40, 'mid'], [20, 'dark'], [40, 'mid'], [40, 'dark']] },
  { x: -180, y: 288, slots: [[40, 'mid'], [20, 'dark'], [40, 'mid'], [40, 'dark'], [20, 'accent'], [40, 'dark'], [40, 'mid']] },
  { x: -420, y: 572, slots: [[40, 'dark'], [40, 'mid'], [20, 'dark'], [40, 'mid'], [40, 'dark'], [40, 'mid'], [20, 'dark']] },
  { x: -260, y: 696, slots: [[20, 'mid'], [20, 'accent'], [40, 'dark'], [40, 'mid'], [20, 'dark'], [40, 'accent'], [40, 'dark']] },
  { x: -340, y: 980, slots: [[40, 'mid'], [40, 'dark'], [40, 'accent'], [20, 'mid'], [40, 'dark'], [20, 'mid'], [40, 'dark']] },
  { x: -200, y: 1104, slots: [[40, 'dark'], [20, 'mid'], [40, 'dark'], [40, 'mid'], [40, 'dark'], [20, 'accent'], [40, 'mid']] },
];

const LANES = [77, 485, 893, 1301];

const TRUCKS: { x: number; y: number; tone: Tone }[] = [
  { x: 480, y: 77, tone: 'mid' },
  { x: 1150, y: 893, tone: 'dark' },
];

const CONTAINERS = ROWS.flatMap(({ x, y, slots }) => {
  let cursor = x;
  return slots.map(([feet, tone]) => {
    const container = { x: cursor, y, length: LENGTH[feet], tone };
    cursor += LENGTH[feet] + GAP;
    return container;
  });
});

function Container({ x, y, length, tone }: { x: number; y: number; length: number; tone: Tone }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width={length} height={WIDTH} rx={3} className={TONE_CLASS[tone]} />
      <rect x={14} y={10} width={length - 28} height={WIDTH - 20} fill="url(#container-ribs)" />
      {[0, length - 10].map((cx) =>
        [0, WIDTH - 10].map((cy) => (
          <rect key={`${cx}-${cy}`} x={cx} y={cy} width={10} height={10} className="fill-brand-950/60" />
        ))
      )}
    </g>
  );
}

function Truck({ x, y, tone }: { x: number; y: number; tone: Tone }) {
  return (
    <g>
      <rect x={x + LENGTH[40]} y={y - 16} width={34} height={32} className="fill-brand-900" />
      <Container x={x} y={y - WIDTH / 2} length={LENGTH[40]} tone={tone} />
      <g transform={`translate(${x + LENGTH[40] + 22} ${y - 48})`}>
        <rect width={104} height={96} rx={12} className="fill-brand-100" />
        <rect x={66} y={10} width={20} height={76} rx={5} className="fill-brand-900" />
        <rect x={14} y={14} width={38} height={68} rx={4} className="fill-brand-200" />
      </g>
    </g>
  );
}

export function ContainerYardBackground() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1920 1080"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full bg-brand-950"
    >
      <defs>
        <pattern id="container-ribs" width={20} height={WIDTH} patternUnits="userSpaceOnUse">
          <rect width={8} height={WIDTH} className="fill-brand-950/30" />
        </pattern>
      </defs>

      <g transform="rotate(-14 960 540)">
        {LANES.map((y) => (
          <line key={y} x1={-400} x2={2400} y1={y} y2={y} strokeWidth={6} strokeDasharray="56 44" className="stroke-brand-700" />
        ))}
        {CONTAINERS.map((container) => (
          <Container key={`${container.x}-${container.y}`} {...container} />
        ))}
        {TRUCKS.map((truck) => (
          <Truck key={truck.y} {...truck} />
        ))}
      </g>
    </svg>
  );
}
