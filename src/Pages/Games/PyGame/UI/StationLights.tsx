const COUNT = 60;
const spread = (index: number, salt: number) => (Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453) % 1;

const lights = Array.from({ length: COUNT }, (_, index) => {
  const way = index / (COUNT - 1);
  return { x: 905 - way * 235 + spread(index, 1) * 46, y: 300 + way * 245 + spread(index, 2) * 20 };
});

export default function StationLights({ count }: { count: number }) {
  return (
    <svg className="station-lights" viewBox="0 0 1536 1024">
      <radialGradient id="station-glow">
        <stop offset="0" stopColor="#ffc978" stopOpacity="0.75" />
        <stop offset="1" stopColor="#ffb35c" stopOpacity="0" />
      </radialGradient>
      {lights.slice(0, count).map(({ x, y }, index) => (
        <g key={index} style={{ animationDelay: `${index * 180}ms` }}>
          <circle cx={x} cy={y} r="24" fill="url(#station-glow)" />
          <circle cx={x} cy={y} r="3.6" fill="#fff0c8" />
        </g>
      ))}
    </svg>
  );
}
