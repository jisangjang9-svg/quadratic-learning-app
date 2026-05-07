import { RefreshCcw, Sparkles } from 'lucide-react';
import { sampleExpressions } from '../utils/quadratic';

// 수식 입력부는 학생이 가장 오래 머무는 영역이라 예시 버튼과 즉시 피드백을 함께 둡니다.
export default function ExpressionInput({ value, onChange }) {
  const pickSample = () => {
    const currentIndex = sampleExpressions.indexOf(value);
    const next = sampleExpressions[(currentIndex + 1) % sampleExpressions.length];
    onChange(next);
  };

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-mint">식 입력</p>
          <h2 className="mt-1 text-xl font-black text-ink">인수분해할 이차식을 써 보세요</h2>
        </div>
        <button
          type="button"
          onClick={pickSample}
          className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm font-bold text-slate-700 transition hover:border-mint hover:text-mint"
        >
          <RefreshCcw size={16} />
          예시 바꾸기
        </button>
      </div>

      <label className="mt-4 block">
        <span className="sr-only">이차식 입력</span>
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="예: x^2 + 5x + 6 = 0"
          className="w-full rounded-md border-2 border-slate-200 bg-skyglass px-4 py-4 text-lg font-extrabold text-ink outline-none transition focus:border-mint focus:bg-white"
        />
      </label>

      <div className="mt-4 flex items-start gap-2 rounded-md bg-amber-50 p-3 text-sm text-amber-900">
        <Sparkles className="mt-0.5 shrink-0" size={17} />
        <p>
          부호가 헷갈리면 상수항의 부호부터 보세요. 곱이 음수면 두 수의 부호가 서로 다릅니다.
        </p>
      </div>
    </section>
  );
}
