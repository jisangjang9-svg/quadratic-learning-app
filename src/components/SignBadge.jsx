// 학생들이 자주 헷갈리는 부호를 작은 배지로 분리해 시각적으로 강조합니다.
export default function SignBadge({ value }) {
  const isMinus = Number(value) < 0;
  const sign = isMinus ? '-' : '+';

  return (
    <span
      className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2 text-sm font-extrabold ${
        isMinus ? 'sign-minus' : 'sign-plus'
      }`}
      aria-label={`${sign} 부호`}
    >
      {sign}
    </span>
  );
}
