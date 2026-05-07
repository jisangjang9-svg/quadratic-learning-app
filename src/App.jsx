import { useMemo, useState } from 'react';
import Dashboard from './components/Dashboard';
import ExpressionInput from './components/ExpressionInput';
import FactorSteps from './components/FactorSteps';
import FeedbackPanel from './components/FeedbackPanel';
import GraphPanel from './components/GraphPanel';
import SolutionPanel from './components/SolutionPanel';
import { analyzeQuadratic } from './utils/quadratic';

// App은 페이지 레이아웃과 상태만 책임지고, 실제 학습 기능은 컴포넌트로 분리합니다.
export default function App() {
  const [expression, setExpression] = useState('x^2 + 5x + 6 = 0');
  const analysis = useMemo(() => analyzeQuadratic(expression), [expression]);

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f7fbfc_0%,#eef8ff_44%,#ffffff_100%)]">
      <div className="mx-auto grid w-full max-w-7xl gap-5 px-4 py-5 sm:px-6 lg:grid-cols-[1fr_320px] lg:px-8 lg:py-8">
        <section className="space-y-5">
          <header className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft sm:p-6">
            <p className="text-sm font-black text-coral">중학생을 위한 단계형 수학 학습</p>
            <div className="mt-2 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <h1 className="text-3xl font-black tracking-normal text-ink sm:text-4xl">
                  이차방정식과 인수분해
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                  수식을 입력하면 부호를 함께 확인하며 인수분해 과정, 해, 그래프의 x절편을 한 번에 연결합니다.
                </p>
              </div>
              <div className="rounded-md bg-ink px-4 py-3 text-sm font-bold text-white">
                공통인수 → 두 수 → 인수분해 → 해
              </div>
            </div>
          </header>

          <ExpressionInput value={expression} onChange={setExpression} />
          <FeedbackPanel parsed={analysis.parsed} />
          <FactorSteps analysis={analysis} />
          <div className="grid gap-5 xl:grid-cols-[0.95fr_1.05fr]">
            <SolutionPanel analysis={analysis} />
            <GraphPanel analysis={analysis} />
          </div>
        </section>

        <Dashboard analysis={analysis} />
      </div>
    </main>
  );
}
