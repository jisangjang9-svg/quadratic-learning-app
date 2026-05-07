import { CheckCircle2 } from 'lucide-react';
import SignBadge from './SignBadge';
import StepCard from './StepCard';
import { equationText, factorText, formatSignedNumber, rootLabel } from '../utils/quadratic';

// 요구된 순서인 공통인수 확인 → 두 수 찾기 → 인수분해 → 해 구하기를 고정된 흐름으로 시각화합니다.
export default function FactorSteps({ analysis }) {
  if (!analysis.parsed.ok) return null;

  const { coefficients } = analysis.parsed;
  const { common, reduced, factorPair, roots, factorable } = analysis;
  const commonText =
    common === 1 ? '공통인수 없음' : common === -1 ? '-1을 곱해 x^2 계수를 양수로 정리' : `${common}을 먼저 묶기`;

  return (
    <section className="grid gap-4 lg:grid-cols-2">
      <StepCard number="1" title="공통인수 확인">
        <p className="font-semibold text-slate-900">{equationText(coefficients)}</p>
        <p className="mt-2">
          세 계수 {coefficients.a}, {coefficients.b}, {coefficients.c}의 공통인수를 확인합니다.
          결과: <strong>{commonText}</strong>
        </p>
      </StepCard>

      <StepCard number="2" title="곱이 되는 두 수 찾기" tone="coral">
        {factorable ? (
          <>
            <p>
              줄인 식은 <strong>{equationText(reduced)}</strong> 입니다.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="font-bold">부호 확인</span>
              <SignBadge value={factorPair[0].q} />
              <span>{Math.abs(factorPair[0].q)}</span>
              <SignBadge value={factorPair[1].q} />
              <span>{Math.abs(factorPair[1].q)}</span>
            </div>
            <p className="mt-2">
              상수항의 곱은 {reduced.c}, 가운데 항은 {formatSignedNumber(reduced.b)}x가 되도록 조합합니다.
            </p>
          </>
        ) : (
          <p>
            정수 인수분해가 바로 되지 않아요. 판별식이나 근의 공식을 이용해 해를 확인할 수 있습니다.
          </p>
        )}
      </StepCard>

      <StepCard number="3" title="인수분해">
        {factorable ? (
          <div className="space-y-2">
            <p>
              <strong>
                {common === 1 ? '' : `${common}`}
                ({factorText(factorPair[0])})({factorText(factorPair[1])}) = 0
              </strong>
            </p>
            <p>
              괄호를 다시 전개하면 원래의 x^2항, x항, 상수항이 돌아오는지 확인합니다.
            </p>
          </div>
        ) : (
          <p>이 식은 정수 괄호 두 개로 깔끔하게 나뉘지 않습니다.</p>
        )}
      </StepCard>

      <StepCard number="4" title="해 구하기" tone="coral">
        <div className="space-y-2">
          {factorable && (
            <p>
              곱해서 0이 되려면 적어도 한 괄호가 0이어야 하므로 각 괄호를 0으로 둡니다.
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            {roots.length ? (
              roots.map((root) => (
                <span key={root} className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-2 text-sm font-black text-emerald-800">
                  <CheckCircle2 size={16} />
                  {rootLabel(root)}
                </span>
              ))
            ) : (
              <span className="rounded-full bg-slate-100 px-3 py-2 text-sm font-bold text-slate-700">
                실수 해가 없어요
              </span>
            )}
          </div>
        </div>
      </StepCard>
    </section>
  );
}
