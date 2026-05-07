import { LineChart } from 'lucide-react';
import { rootLabel } from '../utils/quadratic';

const width = 560;
const height = 320;
const padding = 42;

const toScreenX = (x, minX, maxX) => padding + ((x - minX) / (maxX - minX)) * (width - padding * 2);
const toScreenY = (y, minY, maxY) => height - padding - ((y - minY) / (maxY - minY)) * (height - padding * 2);

// SVG 그래프는 별도 라이브러리 없이도 x절편과 포물선을 명확하게 보여 주기 충분합니다.
export default function GraphPanel({ analysis }) {
  if (!analysis.parsed.ok) return null;

  const { a, b, c } = analysis.parsed.coefficients;
  const roots = analysis.roots.filter(Number.isFinite);
  const vertexX = -b / (2 * a);
  const rootSpan = roots.length ? Math.max(...roots.map((root) => Math.abs(root))) : 3;
  const maxAbsX = Math.max(4, Math.ceil(Math.abs(vertexX) + rootSpan + 2));
  const minX = -maxAbsX;
  const maxX = maxAbsX;
  const samples = Array.from({ length: 90 }, (_, index) => {
    const x = minX + ((maxX - minX) * index) / 89;
    return { x, y: a * x * x + b * x + c };
  });
  const yValues = [...samples.map((point) => point.y), 0];
  const minY = Math.min(-2, Math.floor(Math.min(...yValues) - 1));
  const maxY = Math.max(2, Math.ceil(Math.max(...yValues) + 1));
  const path = samples
    .map((point, index) => {
      const command = index === 0 ? 'M' : 'L';
      return `${command}${toScreenX(point.x, minX, maxX).toFixed(1)},${toScreenY(point.y, minY, maxY).toFixed(1)}`;
    })
    .join(' ');
  const axisY = toScreenY(0, minY, maxY);
  const axisX = toScreenX(0, minX, maxX);

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft sm:p-5">
      <div className="flex items-center gap-2">
        <LineChart className="text-coral" size={22} />
        <h2 className="text-xl font-black text-ink">그래프와 x절편</h2>
      </div>

      <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 bg-skyglass">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label="이차함수 그래프">
          <defs>
            <linearGradient id="curveGradient" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#2fbf9f" />
              <stop offset="100%" stopColor="#f97367" />
            </linearGradient>
          </defs>
          <line x1={padding} y1={axisY} x2={width - padding} y2={axisY} stroke="#64748b" strokeWidth="1.5" />
          <line x1={axisX} y1={padding} x2={axisX} y2={height - padding} stroke="#64748b" strokeWidth="1.5" />
          <text x={width - padding + 8} y={axisY + 4} className="fill-slate-500 text-xs font-bold">x</text>
          <text x={axisX + 6} y={padding - 10} className="fill-slate-500 text-xs font-bold">y</text>
          <path d={path} fill="none" stroke="url(#curveGradient)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
          {roots.map((root) => {
            const cx = toScreenX(root, minX, maxX);
            return (
              <g key={root}>
                <line x1={cx} y1={axisY - 12} x2={cx} y2={axisY + 12} stroke="#be123c" strokeWidth="2" />
                <circle cx={cx} cy={axisY} r="7" fill="#fff" stroke="#be123c" strokeWidth="3" />
                <text x={cx + 9} y={axisY - 12} className="fill-rose-700 text-xs font-black">
                  {rootLabel(root)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {roots.length ? (
          roots.map((root) => (
            <span key={root} className="rounded-full bg-rose-50 px-3 py-2 text-sm font-black text-rose-700">
              x절편 ({rootLabel(root).replace('x = ', '')}, 0)
            </span>
          ))
        ) : (
          <span className="rounded-full bg-slate-100 px-3 py-2 text-sm font-bold text-slate-600">
            표시할 실수 x절편이 없습니다
          </span>
        )}
      </div>
    </section>
  );
}
