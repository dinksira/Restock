const css = `
.rs-loader { display: inline-flex; flex-direction: column; align-items: center; gap: 12px; }
.rs-loader svg { overflow: visible; }
.rs-ink { fill: #143D3A; }
.rs-box, .rs-new { animation: 1.8s infinite both; }
.rs-box { animation-name: rs-stack; }
.rs-new { animation-name: rs-drop; }
.rs-label { font: 500 14px system-ui, sans-serif; color: #143D3A; }

@keyframes rs-stack {
  0% { opacity: 0; transform: translateY(-10px); }
  15%, 85% { opacity: 1; transform: translateY(0); }
  100% { opacity: 0; transform: translateY(0); }
}
@keyframes rs-drop {
  0%, 30% { opacity: 0; transform: translateY(-28px); }
  50% { opacity: 1; transform: translateY(3px); }
  58% { transform: translateY(-4px); }
  66%, 85% { opacity: 1; transform: translateY(0); }
  100% { opacity: 0; transform: translateY(0); }
}
@media (prefers-color-scheme: dark) {
  .rs-ink { fill: #D7EDE8; }
  .rs-label { color: #D7EDE8; }
}
@media (prefers-reduced-motion: reduce) {
  .rs-box, .rs-new { animation: none; }
}
`;

type RestockLoaderProps = {
  size?: number;
  label?: string | null;
};

// Order of stacking: bottom-left, bottom-right, top-left
const boxes = [
  { x: 0, y: 56, delay: "0s" },
  { x: 48, y: 56, delay: "0.12s" },
  { x: 0, y: 8, delay: "0.24s" },
];

export function RestockLoader({
  size = 72,
  label = "Loading\u2026",
}: RestockLoaderProps) {
  return (
    <div className="rs-loader" role="status">
      <style>{css}</style>
      <svg
        width={size}
        height={size}
        viewBox="0 0 124 124"
        aria-hidden="true"
      >
        <g transform="translate(16 12)">
          {boxes.map((b) => (
            <g key={b.delay} className="rs-box" style={{ animationDelay: b.delay }}>
              <rect className="rs-ink" x={b.x} y={b.y} width="40" height="40" rx="9" />
            </g>
          ))}
          <g className="rs-new">
            <g transform="rotate(10 70 18)">
              <rect fill="#F2A23A" x="50" y="-2" width="40" height="40" rx="9" />
              <rect fill="#FFF3DC" x="65" y="-2" width="10" height="15" rx="2" />
            </g>
          </g>
        </g>
      </svg>
      {label ? <span className="rs-label">{label}</span> : null}
    </div>
  );
}

export default RestockLoader;
