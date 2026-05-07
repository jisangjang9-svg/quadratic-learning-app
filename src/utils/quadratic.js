// 이 파일은 수식 해석, 인수분해, 해 계산을 담당합니다.
// UI 컴포넌트가 수학 규칙을 직접 알지 않도록 분리해 유지보수를 쉽게 합니다.

const superscriptTwo = /²/g;

export const sampleExpressions = [
  'x^2 + 5x + 6 = 0',
  'x^2 - x - 12 = 0',
  '2x^2 + 7x + 3 = 0',
  '-x^2 + 4x - 3 = 0'
];

const absGcd = (a, b) => {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y) {
    [x, y] = [y, x % y];
  }
  return x || 1;
};

const gcd3 = (a, b, c) => absGcd(absGcd(a, b), c);

const divisors = (n) => {
  const target = Math.abs(n);
  if (target === 0) return [0];
  const result = [];
  for (let i = 1; i <= target; i += 1) {
    if (target % i === 0) result.push(i, -i);
  }
  return result;
};

const formatNumber = (value) => {
  if (Number.isInteger(value)) return String(value);
  return value.toFixed(2).replace(/\.?0+$/, '');
};

export const formatSignedNumber = (value) => {
  if (value > 0) return `+ ${formatNumber(value)}`;
  if (value < 0) return `- ${formatNumber(Math.abs(value))}`;
  return '+ 0';
};

export const factorText = ({ p, q }) => {
  const left = p === 1 ? 'x' : p === -1 ? '-x' : `${p}x`;
  if (q === 0) return left;
  return `${left} ${formatSignedNumber(q)}`;
};

const cleanInput = (raw) =>
  raw
    .trim()
    .replace(superscriptTwo, '^2')
    .replace(/[−–—]/g, '-')
    .replace(/\s+/g, '')
    .replace(/\*/g, '');

const parseSide = (side) => {
  const coeffs = { a: 0, b: 0, c: 0 };
  const terms = side.match(/[+-]?[^+-]+/g) || [];

  terms.forEach((term) => {
    if (!term) return;
    if (term.includes('x^2')) {
      const value = term.replace('x^2', '');
      coeffs.a += value === '' || value === '+' ? 1 : value === '-' ? -1 : Number(value);
    } else if (term.includes('x')) {
      const value = term.replace('x', '');
      coeffs.b += value === '' || value === '+' ? 1 : value === '-' ? -1 : Number(value);
    } else {
      coeffs.c += Number(term);
    }
  });

  return coeffs;
};

export const parseQuadratic = (raw) => {
  const input = cleanInput(raw);
  const errors = [];

  if (!input) {
    return {
      ok: false,
      input,
      errors: ['수식을 입력해 주세요. 예: x^2 + 5x + 6 = 0'],
      hints: ['x^2항, x항, 상수항을 차례로 적으면 풀이가 쉬워져요.']
    };
  }

  if (/[^0-9xX^+=.-]/.test(input)) {
    errors.push('숫자, x, ^, +, -, = 기호만 사용할 수 있어요.');
  }

  if ((input.match(/=/g) || []).length > 1) {
    errors.push('등호는 한 번만 사용할 수 있어요.');
  }

  const normalized = input.replace(/X/g, 'x');
  const [leftRaw, rightRaw = '0'] = normalized.split('=');
  const left = parseSide(leftRaw);
  const right = parseSide(rightRaw);
  const coefficients = {
    a: left.a - right.a,
    b: left.b - right.b,
    c: left.c - right.c
  };

  if (!normalized.includes('x^2')) {
    errors.push('이차방정식에는 x^2항이 필요해요.');
  }

  if ([coefficients.a, coefficients.b, coefficients.c].some((value) => Number.isNaN(value))) {
    errors.push('계수나 상수항의 형태가 어색해요. 예: -3x, +4, x^2처럼 써 보세요.');
  }

  if (coefficients.a === 0 && !Number.isNaN(coefficients.a)) {
    errors.push('x^2의 계수가 0이면 이차식이 아니에요.');
  }

  return {
    ok: errors.length === 0,
    input,
    coefficients,
    errors,
    hints: buildHints(input, coefficients, errors)
  };
};

const buildHints = (input, { a = 0, b = 0, c = 0 } = {}, errors = []) => {
  const hints = [];

  if (errors.length) {
    hints.push('먼저 모든 항을 왼쪽으로 옮기고 오른쪽은 0으로 만들어 보세요.');
  }

  if (input.includes('=') && !input.endsWith('=0')) {
    hints.push('오른쪽이 0이 아니어도 괜찮아요. 모든 항을 왼쪽으로 옮긴 식으로 다시 비교해 보세요.');
  }

  if (input.includes('+-') || input.includes('-+')) {
    hints.push('부호가 이어진 부분이 보여요. +와 -가 만나는 곳을 괄호로 다시 확인해 보세요.');
  }

  if (c < 0) {
    hints.push('상수항이 음수라면 두 수의 부호는 서로 달라요.');
  } else if (c > 0 && b < 0) {
    hints.push('상수항이 양수이고 x항 계수가 음수라면 두 수가 모두 음수인지 확인해 보세요.');
  } else if (c > 0 && b > 0) {
    hints.push('상수항과 x항 계수가 모두 양수라면 두 수가 모두 양수일 가능성이 커요.');
  }

  if (a !== 0 && Math.abs(a) !== 1) {
    hints.push('x^2의 계수가 1이 아니므로 앞 계수까지 함께 곱해지는 조합을 찾아야 해요.');
  }

  return hints.length ? hints : ['곱은 상수항, 합은 x항 계수가 되는 두 수를 찾아보세요.'];
};

export const analyzeQuadratic = (raw) => {
  const parsed = parseQuadratic(raw);
  if (!parsed.ok) return { parsed };

  const { a, b, c } = parsed.coefficients;
  const common = gcd3(a, b, c);
  const signAdjustedCommon = a < 0 ? -common : common;
  const reduced = {
    a: a / signAdjustedCommon,
    b: b / signAdjustedCommon,
    c: c / signAdjustedCommon
  };
  const factorPair = findIntegerFactors(reduced);
  const discriminant = b * b - 4 * a * c;

  return {
    parsed,
    common: signAdjustedCommon,
    reduced,
    factorPair,
    discriminant,
    roots: factorPair ? rootsFromFactors(factorPair) : rootsFromFormula(a, b, discriminant),
    factorable: Boolean(factorPair)
  };
};

const findIntegerFactors = ({ a, b, c }) => {
  if (c === 0) {
    return [
      { p: 1, q: 0 },
      { p: a, q: b }
    ];
  }

  for (const p of divisors(a)) {
    if (p === 0) continue;
    const r = a / p;
    for (const q of divisors(c)) {
      const s = c === 0 ? 0 : c / q;
      if (q === 0 && c !== 0) continue;
      if (p * r === a && q * s === c && p * s + r * q === b) {
        return [
          { p, q },
          { p: r, q: s }
        ];
      }
    }
  }
  return null;
};

const rootsFromFactors = ([first, second]) => {
  const one = -first.q / first.p;
  const two = -second.q / second.p;
  return [...new Set([one, two])].sort((x, y) => x - y);
};

const rootsFromFormula = (a, b, discriminant) => {
  if (discriminant < 0) return [];
  const sqrt = Math.sqrt(discriminant);
  return [...new Set([(-b - sqrt) / (2 * a), (-b + sqrt) / (2 * a)])].sort((x, y) => x - y);
};

export const equationText = ({ a, b, c }) => {
  const aText = a === 1 ? 'x^2' : a === -1 ? '-x^2' : `${a}x^2`;
  const bText = b === 0 ? '' : ` ${formatSignedNumber(b)}x`;
  const cText = c === 0 ? '' : ` ${formatSignedNumber(c)}`;
  return `${aText}${bText}${cText} = 0`;
};

export const rootLabel = (root) => `x = ${formatNumber(root)}`;
