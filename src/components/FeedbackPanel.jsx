import { AlertTriangle, Lightbulb } from 'lucide-react';

// 틀린 입력일 때 정답을 바로 던지기보다, 학생이 어디를 다시 볼지 좁혀 주는 패널입니다.
export default function FeedbackPanel({ parsed }) {
  if (parsed.ok) return null;

  return (
    <section className="rounded-lg border border-rose-200 bg-white p-4 shadow-soft sm:p-5">
      <div className="flex items-center gap-2 text-rose-700">
        <AlertTriangle size={20} />
        <h2 className="text-lg font-black">입력을 다시 살펴볼 곳</h2>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {parsed.errors.map((error) => (
          <div key={error} className="rounded-md bg-rose-50 p-3 text-sm font-semibold text-rose-900">
            {error}
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-md bg-skyglass p-3">
        <div className="flex items-center gap-2 font-black text-slate-800">
          <Lightbulb size={18} />
          힌트
        </div>
        <ul className="mt-2 space-y-2 text-sm text-slate-700">
          {parsed.hints.map((hint) => (
            <li key={hint}>{hint}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
