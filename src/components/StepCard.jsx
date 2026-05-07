// 네 단계 풀이 흐름을 같은 카드 모양으로 보여 주기 위한 작은 재사용 컴포넌트입니다.
export default function StepCard({ number, title, children, tone = 'mint' }) {
  const toneClass = tone === 'coral' ? 'bg-coral text-white' : 'bg-mint text-white';

  return (
    <article className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-black ${toneClass}`}>
          {number}
        </span>
        <h3 className="text-base font-black text-ink">{title}</h3>
      </div>
      <div className="mt-3 text-sm leading-6 text-slate-700">{children}</div>
    </article>
  );
}
