import { BookOpenCheck } from 'lucide-react';
import { equationText, rootLabel } from '../utils/quadratic';

// 해 설명은 계산 결과를 문장으로 풀어, 공식 암기보다 의미 이해에 초점을 둡니다.
export default function SolutionPanel({ analysis }) {
  if (!analysis.parsed.ok) return null;

  const { coefficients } = analysis.parsed;
  const { roots, factorable } = analysis;

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft sm:p-5">
      <div className="flex items-center gap-2">
        <BookOpenCheck className="text-mint" size={22} />
        <h2 className="text-xl font-black text-ink">해의 의미</h2>
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-700">
        <strong>{equationText(coefficients)}</strong>에서 해는 그래프가 x축과 만나는 x값입니다.
        {factorable
          ? ' 인수분해된 각 괄호가 0이 되는 순간을 찾으면 해를 얻습니다.'
          : ' 정수 인수분해가 어렵다면 판별식으로 실수 해의 개수를 먼저 판단합니다.'}
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {roots.length ? (
          roots.map((root) => (
            <div key={root} className="rounded-md bg-skyglass p-3">
              <p className="text-xs font-bold text-slate-500">x절편</p>
              <p className="mt-1 text-lg font-black text-ink">({rootLabel(root).replace('x = ', '')}, 0)</p>
            </div>
          ))
        ) : (
          <div className="rounded-md bg-slate-100 p-3 text-sm font-semibold text-slate-700">
            x축과 만나지 않으므로 실수 범위의 x절편이 없습니다.
          </div>
        )}
      </div>
    </section>
  );
}
