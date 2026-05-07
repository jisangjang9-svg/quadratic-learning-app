import { Activity, BadgeCheck, CircleHelp, Target } from 'lucide-react';

// 학습 대시보드는 현재 입력의 상태, 난이도, 다음 학습 행동을 빠르게 보여 줍니다.
export default function Dashboard({ analysis }) {
  const parsed = analysis.parsed;
  const status = parsed.ok ? '분석 완료' : '입력 점검';
  const factorable = parsed.ok && analysis.factorable;
  const discriminant = parsed.ok ? analysis.discriminant : null;
  const rootCount = parsed.ok ? analysis.roots.length : 0;
  const difficulty = parsed.ok
    ? Math.abs(parsed.coefficients.a) === 1
      ? '기본'
      : '도전'
    : '준비';

  const cards = [
    {
      label: '현재 상태',
      value: status,
      icon: Activity,
      color: 'text-mint',
      bg: 'bg-emerald-50'
    },
    {
      label: '인수분해',
      value: factorable ? '가능' : parsed.ok ? '공식 확인' : '대기',
      icon: BadgeCheck,
      color: 'text-coral',
      bg: 'bg-rose-50'
    },
    {
      label: '실수 해',
      value: parsed.ok ? `${rootCount}개` : '-',
      icon: Target,
      color: 'text-sky-700',
      bg: 'bg-sky-50'
    },
    {
      label: '난이도',
      value: difficulty,
      icon: CircleHelp,
      color: 'text-amber-700',
      bg: 'bg-amber-50'
    }
  ];

  return (
    <aside className="space-y-4">
      <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
        <h2 className="text-lg font-black text-ink">학습 대시보드</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-1">
          {cards.map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} className={`rounded-lg ${bg} p-3`}>
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-slate-500">{label}</p>
                <Icon className={color} size={18} />
              </div>
              <p className="mt-2 text-xl font-black text-ink">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
        <h2 className="text-lg font-black text-ink">오늘의 체크</h2>
        <div className="mt-3 space-y-3 text-sm text-slate-700">
          <label className="flex items-center gap-3">
            <input type="checkbox" className="h-4 w-4 accent-emerald-600" defaultChecked={parsed.ok} readOnly />
            식을 0으로 정리했다
          </label>
          <label className="flex items-center gap-3">
            <input type="checkbox" className="h-4 w-4 accent-emerald-600" defaultChecked={factorable} readOnly />
            곱과 합을 비교했다
          </label>
          <label className="flex items-center gap-3">
            <input type="checkbox" className="h-4 w-4 accent-emerald-600" defaultChecked={rootCount > 0} readOnly />
            x절편을 해와 연결했다
          </label>
        </div>
        {parsed.ok && (
          <p className="mt-4 rounded-md bg-slate-50 p-3 text-sm font-semibold text-slate-700">
            판별식 D = {discriminant}. {discriminant >= 0 ? '그래프가 x축과 만납니다.' : '그래프가 x축과 만나지 않습니다.'}
          </p>
        )}
      </section>
    </aside>
  );
}
