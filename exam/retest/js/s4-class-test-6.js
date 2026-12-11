(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.RetestS4ClassTest6 = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var ID = 's4-class-test-6';
  var MARKS = Object.freeze({ '1a': 1, '1b': 1, '2': 2, '3a': 3, '3b': 2, '4': 3, '5': 5, '6': 6 });
  var MARKING = Object.freeze({
    '1a': { M: 0, A: 1 }, '1b': { M: 0, A: 1 }, '2': { M: 1, A: 1 },
    '3a': { M: 2, A: 1 }, '3b': { M: 1, A: 1 }, '4': { M: 1, A: 2 },
    '5': { M: 4, A: 1 }, '6a': { M: 2, A: 1 }, '6b': { M: 2, A: 1 }
  });
  var FIXED_V1 = Object.freeze({ shift: 0, q2Constant: 5, q3Scale: 1, q5Shift: 0 });
  var TOTAL_MARKS = 23;
  var PART_ORDER = ['1a', '1b', '2', '3a', '3b', '4', '5', '6a', '6b'];
  var PAPER_GROUPS = [['1a', '1b', '2'], ['3a', '3b'], ['4', '5'], ['6a', '6b']];
  var PAGE_SPACE_CM = [8.5, 8, 7.5, 6.5];
  var Q1_POOL = [
    { coefficients: [4, -3, 2, -1], expression: '4−3x+2x^{2}−x^{3}', targetPower: 2 },
    { coefficients: [7, 2, 0, -4, 2], expression: '7+2x−4x^{3}+2x^{4}', targetPower: 0 },
    { coefficients: [-6, 5, -2, 3], expression: '−6+5x−2x^{2}+3x^{3}', targetPower: 1 },
    { coefficients: [-2, 4, -1, 0, 3], expression: '−2+4x−x^{2}+3x^{4}', targetPower: 2 },
    { coefficients: [9, -4, 3, 0, -2], expression: '9−4x+3x^{2}−2x^{4}', targetPower: 0 },
    { coefficients: [5, -1, -3, 2], expression: '5−x−3x^{2}+2x^{3}', targetPower: 1 }
  ];
  var Q2_POOL = [
    { coefficients: [3, 2, -2, 4], divisor: [2, -1] },
    { coefficients: [7, 2, 4, 8], divisor: [2, 1] },
    { coefficients: [1, 5, -2, 3], divisor: [1, -2] },
    { coefficients: [2, 0, -3, 0, 2], divisor: [1, 3] }
  ];
  var Q5_SHIFT_POOL = [];
  for (var q5Shift = 1; q5Shift <= 20; q5Shift += 1) Q5_SHIFT_POOL.push(q5Shift, -q5Shift);

  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function parseVersion(value) {
    var match = String(value == null ? '' : value).trim().match(/^V?([1-9][0-9]*)$/i);
    if (!match || !Number.isSafeInteger(Number(match[1]))) throw new Error('版本須為正整數，例如 V2。');
    return Number(match[1]);
  }
  function fmt(value) { return String(value).replace(/-/g, '−'); }
  function ascAdd(a, b) {
    var out = new Array(Math.max(a.length, b.length)).fill(0);
    out.forEach(function (_, i) { out[i] = (a[i] || 0) + (b[i] || 0); });
    return out;
  }
  function ascMul(a, b) {
    var out = new Array(a.length + b.length - 1).fill(0);
    a.forEach(function (x, i) { b.forEach(function (y, j) { out[i + j] += x * y; }); });
    return out;
  }
  function ascShift(poly, h) {
    var out = [0];
    poly.forEach(function (coefficient, power) {
      var term = [coefficient];
      for (var i = 0; i < power; i += 1) term = ascMul(term, [h, 1]);
      out = ascAdd(out, term);
    });
    return out;
  }
  function polyText(ascending) {
    var pieces = [];
    for (var power = ascending.length - 1; power >= 0; power -= 1) {
      var c = ascending[power];
      if (!c) continue;
      var magnitude = Math.abs(c), variable = power === 0 ? '' : power === 1 ? 'x' : 'x^{' + power + '}';
      var body = (variable && magnitude === 1 ? '' : magnitude) + variable;
      pieces.push((pieces.length === 0 ? (c < 0 ? '−' : '') : (c < 0 ? ' − ' : ' + ')) + body);
    }
    return pieces.join('') || '0';
  }
  function linearX(constant) {
    return constant === 0 ? 'x' : 'x' + (constant < 0 ? '−' + Math.abs(constant) : '+' + constant);
  }
  function linearWithCoefficient(coefficient, constant) {
    var lead = coefficient === 1 ? 'x' : coefficient === -1 ? '−x' : fmt(coefficient) + 'x';
    return lead + (constant < 0 ? '−' + Math.abs(constant) : constant > 0 ? '+' + constant : '');
  }
  function rootText(value) {
    var doubled = Math.round(Math.abs(value) * 2);
    var magnitude = doubled % 2 === 0 ? String(doubled / 2) : '\\frac{' + doubled + '}{2}';
    return (value < 0 ? '−' : '') + magnitude;
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var remainder = a % b; a = b; b = remainder; } return a || 1; }
  function rational(n, d) {
    if (d < 0) { n = -n; d = -d; }
    var divisor = gcd(n, d);
    return { n: n / divisor, d: d / divisor };
  }
  function pairNumber(value) { return value.n / value.d; }
  function fraction(n, d) {
    var value = rational(n, d);
    var sign = value.n < 0 ? '−' : '';
    return value.d === 1 ? sign + Math.abs(value.n) : sign + '\\frac{' + Math.abs(value.n) + '}{' + value.d + '}';
  }
  function plainFraction(n, d) {
    var value = rational(n, d);
    return value.d === 1 ? String(value.n) : value.n + '/' + value.d;
  }
  function fractionExpression(numerator, denominator) {
    var top = /[+−]/.test(numerator.slice(1)) ? '(' + numerator + ')' : numerator;
    var bottom = denominator === 'x' ? denominator : '(' + denominator + ')';
    return top + '/' + bottom;
  }
  function signedTerms(terms) {
    var output = '';
    terms.forEach(function (term) {
      var coefficient = term[0], variable = term[1] || '';
      if (!coefficient) return;
      var magnitude = Math.abs(coefficient);
      var body = variable ? (magnitude === 1 ? '' : magnitude) + variable : String(magnitude);
      if (!output) output = coefficient < 0 ? '−' + body : body;
      else output += coefficient < 0 ? '−' + body : '+' + body;
    });
    return output || '0';
  }
  function normalisedEquation(root, right) {
    var sign = root < 0 ? -1 : 1;
    return { a: Math.abs(root), b: sign, right: sign * right };
  }
  function equationText(equation) {
    return signedTerms([[equation.a, 'a'], [equation.b, 'b']]) + '=' + fmt(equation.right);
  }
  function evaluationText(coefficients, root) {
    var rootValue = fraction(root.n, root.d), terms = [];
    for (var power = coefficients.length - 1; power >= 0; power -= 1) {
      var coefficient = coefficients[power];
      if (!coefficient) continue;
      var body = power === 0 ? String(Math.abs(coefficient)) :
        (Math.abs(coefficient) === 1 ? '' : String(Math.abs(coefficient))) + '(' + rootValue + ')' +
          (power === 1 ? '' : '^{' + power + '}');
      terms.push((terms.length === 0 ? (coefficient < 0 ? '−' : '') : (coefficient < 0 ? '−' : '+')) + body);
    }
    return terms.join('') || '0';
  }
  function step(question, text, mark, criterion) {
    return { question: String(question), text: text, mark: mark ? '(' + mark + ')' : '',
      markLabel: mark ? '— ' + mark + (criterion ? ': ' + criterion : '') : '' };
  }
  function answerTotals(steps) {
    return steps.reduce(function (totals, item) {
      var match = String(item.mark || '').match(/\((\d+)(M|A)\)/);
      if (match) totals[match[2]] += Number(match[1]);
      return totals;
    }, { M: 0, A: 0 });
  }
  function sourceParams(version) {
    if (version === 1) return Object.assign(clone(FIXED_V1), {
      q1Data: { coefficients: [3, -1, -5, 0, 2], expression: '3−x+2x^{4}−5x^{2}', targetPower: 1 },
      q2Data: { coefficients: [5, 0, -1, 2], divisor: [2, -1] }, q5Shift: 0
    });
    var shifts = [];
    for (var positive = 1; positive <= 20; positive += 1) if (positive !== 2) shifts.push(positive);
    for (var negative = 2; negative <= 40; negative += 1) shifts.push(-negative);
    var h = shifts[(version - 2) % shifts.length];
    var q1Data = Q1_POOL[(version - 2) % Q1_POOL.length];
    var q2Data = Q2_POOL[(version - 2) % Q2_POOL.length];
    var q3Scale = 1;
    var q5Shift = Q5_SHIFT_POOL[(version - 2) % Q5_SHIFT_POOL.length];
    return { shift: h, q2Constant: version + 4, q3Scale: q3Scale, q5Shift: q5Shift,
      q1Data: clone(q1Data), q2Data: clone(q2Data) };
  }
  function buildQuestions(p) {
    var h = p.shift;
    var q1Asc = p.q1Data.coefficients.slice();
    var q1Expr = p.q1Data.expression;
    var q1TargetPower = p.q1Data.targetPower;
    var q1TargetCoefficient = q1Asc[q1TargetPower] || 0;
    var q2Asc = p.q2Data.coefficients.slice(), q2Divisor = p.q2Data.divisor.slice();
    var q2Root = rational(-q2Divisor[1], q2Divisor[0]);
    var q2Remainder = q2Asc.reduce(function (sum, coefficient, power) {
      return sum + coefficient * Math.pow(pairNumber(q2Root), power);
    }, 0);
    var q2 = '求 $' + polyText(q2Asc) + '$ 除以 $' + linearWithCoefficient(q2Divisor[0], q2Divisor[1]) + '$ 的餘式。';
    var q3Asc = ascShift([-8, -4, 2, 1], h).map(function (v) { return v * p.q3Scale; });
    var root1 = 2 - h, root2 = -2 - h;
    var q3Const = q3Asc[0];
    var q3 = '已知 $g(x)=x^3+ax^2+bx' + (q3Asc[0] < 0 ? '−' + Math.abs(q3Asc[0]) : '+' + q3Asc[0]) + '$，其中 $a$ 及 $b$ 為常數。若 $' + linearX(h - 2) + '$ 是 $g(x)$ 的因式，且 $g(x)$ 除以 $' + linearX(h + 1) + '$ 的餘式為 $' + fmt(-3 * p.q3Scale) + '$，';
    var q4a = ascShift([ -4, 0, 1 ], h), q4b = ascShift([ -6, 1, 1 ], h);
    var q5h = p.q5Shift;
    var q5Raw = q5h === 0 ? '\\frac{4−x}{x^{2}+4x−5}\\div\\frac{x^{2}−4x}{3x+15}−\\frac{2+x}{1−x}' :
      '\\frac{' + polyText([4 - q5h, -1]) + '}{' + polyText([q5h * q5h + 4 * q5h - 5, 2 * q5h + 4, 1]) +
      '}\\div\\frac{' + polyText([q5h * q5h - 4 * q5h, 2 * q5h - 4, 1]) + '}{' + polyText([3 * q5h + 15, 3]) +
      '}−\\frac{' + polyText([q5h + 2, 1]) + '}{' + polyText([1 - q5h, -1]) + '}';
    var q5Expression = '$' + q5Raw + '$';
    var q5Question = '化簡 ' + q5Expression;
    var g6Asc = ascShift([-1, -21, -8, 4], h);
    var divisor = [h + 2, 1];
    var h6Asc = ascAdd(ascMul(g6Asc, divisor), divisor);
    var q6XCoefficient = h6Asc[1] || 0;
    var q6FactorAsc = g6Asc.slice();
    q6FactorAsc[0] += 1;
    var q6 = '定義 $g(x)=' + polyText(g6Asc) + '$。設 $h(x)=4x^4+ax^3+bx^2' +
      (q6XCoefficient < 0 ? '−' + Math.abs(q6XCoefficient) : '+' + q6XCoefficient) + 'x+c$，其中 $a$、$b$ 和 $c$ 均為常數。當 $h(x)$ 除以 $g(x)$ 時，其商式與餘式相同。';
    return {
      q1: '設多項式 $P(x)=' + q1Expr + '$。', q1Sorted: polyText(q1Asc),
      q1Degree: q1Asc.length - 1, q1TargetPower: q1TargetPower,
      q1TargetCoefficient: q1TargetCoefficient, q1XCoefficient: q1Asc[1] || 0,
      q1TargetLabel: q1TargetPower === 0 ? '常數項' : q1TargetPower === 1 ? 'x 的係數' : '$x^{' + q1TargetPower + '}$ 的係數',
      q1TargetQuestionLabel: q1TargetPower === 0 ? '常數項' : q1TargetPower === 1 ? '$x$ 的係數' : '$x^{' + q1TargetPower + '}$ 的係數',
      q2: q2, q2Polynomial: q2Asc, q2Divisor: q2Divisor, q2Root: q2Root, q2Remainder: q2Remainder,
      q2Evaluation: evaluationText(q2Asc, q2Root),
      q3: q3, q3Coefficients: q3Asc, q3Roots: [root1, root2, root2], q3Scale: p.q3Scale,
      q4: '求 $' + polyText(q4a) + '$ 及 $' + polyText(q4b) + '$ 的 H.C.F. 及 L.C.M.。',
      q4A: polyText(q4a), q4B: polyText(q4b),
      q4Hcf: linearX(h - 2),
      q4Lcm: '(' + linearX(h - 2) + ')(' + linearX(h + 2) + ')(' + linearX(h + 3) + ')',
      q5: q5Question, q5Stem: '化簡', q5Expression: q5Expression, q5Raw: q5Raw,
      q5Shift: q5h, q5Answer: fractionExpression(linearX(q5h + 3), linearX(q5h)),
      q6: q6, q6Quotient: linearX(h + 2), q6GCoefficients: g6Asc,
      q6FactorCoefficients: q6FactorAsc, q6XCoefficient: q6XCoefficient,
      q6Roots: [-h, 7 / 2 - h, -3 / 2 - h, -h - 2].sort(function (left, right) { return left - right; }),
      q6RootsText: [-h, 7 / 2 - h, -3 / 2 - h, -h - 2].sort(function (left, right) { return left - right; }).map(rootText)
    };
  }
  function markingSteps(p, q) {
    var a = q.q3Coefficients[2], b = q.q3Coefficients[1], c = q.q3Coefficients[0];
    var r = q.q3Roots[0], s = -1 - p.shift, h = p.shift;
    function u(offset) {
      var value = h + offset;
      return value === 0 ? 'x' : '(x' + (value < 0 ? '−' + Math.abs(value) : '+' + value) + ')';
    }
    function signedSum(terms) {
      return terms.map(function (term, index) {
        var coefficient = term[0], body = term[1];
        if (!coefficient) return '';
        return (index === 0 ? (coefficient < 0 ? '−' : '') : (coefficient < 0 ? '−' : '+')) +
          (Math.abs(coefficient) === 1 && body ? '' : Math.abs(coefficient)) + body;
      }).filter(Boolean).join('') || '0';
    }
    var q3FirstRight = (-r * r * r - c) / r;
    var q3SecondRight = (-3 - s * s * s - c) / s;
    var equation1 = normalisedEquation(r, q3FirstRight), equation2 = normalisedEquation(s, q3SecondRight);
    var q3Quotient = [
      q.q3Coefficients[1] + r * q.q3Coefficients[2] + r * r * q.q3Coefficients[3],
      q.q3Coefficients[2] + r * q.q3Coefficients[3],
      q.q3Coefficients[3]
    ];
    var addEquations = equation1.b !== equation2.b;
    var eliminationA = addEquations ? equation1.a + equation2.a : equation1.a - equation2.a;
    var eliminationRight = addEquations ? equation1.right + equation2.right : equation1.right - equation2.right;
    var eliminationSymbol = addEquations ? '(1)+(2)' : '(1)−(2)';
    if (eliminationA < 0) {
      eliminationA = -eliminationA;
      eliminationRight = -eliminationRight;
      eliminationSymbol = addEquations ? '−(1)−(2)' : '(2)−(1)';
    }
    var q5h = q.q5Shift;
    function q5Factor(offset) {
      var factor = linearX(q5h + offset);
      return factor === 'x' ? factor : '(' + factor + ')';
    }
    var q5Numerator = q5h === 0 ? '4−x' : polyText([4 - q5h, -1]);
    var q5ThirdNumerator = q5h === 0 ? 'x+2' : linearX(q5h + 2);
    var q5ThirdDenominator = q5h === 0 ? '1−x' : polyText([1 - q5h, -1]);
    var q5Factored = '\\frac{' + q5Numerator + '}{' + q5Factor(5) + q5Factor(-1) + '}\\times\\frac{3' + q5Factor(5) + '}{' +
      q5Factor(0) + q5Factor(-4) + '}−\\frac{' + q5ThirdNumerator + '}{' + q5ThirdDenominator + '}';
    function factorWrap(value) { return value === 'x' ? value : value.charAt(0) === '(' ? value : '(' + value + ')'; }
    var q6Factorization = factorWrap(h === 0 ? 'x' : u(0)) + '(' + linearWithCoefficient(2, 2 * h - 7) + ')(' +
      linearWithCoefficient(2, 2 * h + 3) + ')' + factorWrap(u(2));
    var steps = [
      step('1', '1(a)　$P(x)=' + q.q1Sorted + '$ //', '1A'),
      step('1', '1(b)　次數 $=' + q.q1Degree + '$，' + q.q1TargetLabel + ' $=' + fmt(q.q1TargetCoefficient) + '$ //', '1A', '兩項全對'),
      step('2', '2　餘式 $=f(' + fraction(q.q2Root.n, q.q2Root.d) + ')$', '1M',
        'f(' + plainFraction(q.q2Root.n, q.q2Root.d) + ')'),
      step('2', '$=' + q.q2Evaluation + '$', ''),
      step('2', '$=' + q.q2Remainder + '$ //', '1A'),
      step('3', '3(a)　∵ $' + linearX(h - 2) + '$ 是 $g(x)$ 的因式，∴ $g(' + fmt(r) + ')=0$', '1M', 'g(' + fmt(r) + ')=0'),
      step('3', '$' + signedTerms([[r * r * r, ''], [r * r, 'a'], [r, 'b'], [c, '']]) + '=0\\Rightarrow ' + equationText(equation1) + '$　(1)', ''),
      step('3', '$g(' + fmt(s) + ')=' + fmt(-3 * p.q3Scale) + '$', '1M',
        'g(' + fmt(s) + ')=' + fmt(-3 * p.q3Scale)),
      step('3', '$' + signedTerms([[s * s * s, ''], [s * s, 'a'], [s, 'b'], [c, '']]) + '=' + fmt(-3 * p.q3Scale) + '\\Rightarrow ' + equationText(equation2) + '$　(2)', ''),
      step('3', eliminationSymbol + '：$' + fmt(eliminationA) + 'a=' + fmt(eliminationRight) + '$，$a=' + fmt(a) + '$；代入 (1)：$b=' + fmt(b) + '$', ''),
      step('3', '$a=' + fmt(a) + '$，$b=' + fmt(b) + '$ //', '1A'),
      step('3', '3(b)　$g(x)=' + polyText(q.q3Coefficients) + '$', ''),
      step('3', '$=' + (p.q3Scale === 1 ? '' : p.q3Scale) + u(-2) + '(' + polyText(q3Quotient) + ')$',
        '1M', '長除法或分組'),
      step('3', '$=' + (p.q3Scale === 1 ? '' : p.q3Scale) + u(-2) + u(2) + '^2$ //', '1A'),
      step('3', '*Check：$g(' + fmt(q.q3Roots[1]) + ')=0$', '', '', { check: true }),
      step('4', '4　$' + q.q4A + '=(' + q.q4Hcf + ')(' + linearX(h + 2) + ')$', ''),
      step('4', '$' + q.q4B + '=(' + q.q4Hcf + ')(' + linearX(h + 3) + ')$', '1M', '因式分解'),
      step('4', 'H.C.F. $=' + q.q4Hcf + '$ //', '1A'),
      step('4', 'L.C.M. $=' + q.q4Lcm + '$ //', '1A'),
      step('5', '5　$=' + q5Factored + '$', '1M', '因式分解（全部正確）'),
      step('5', '$=\\frac{−3}{' + q5Factor(0) + q5Factor(-1) + '}−\\frac{' + q5ThirdNumerator + '}{' + q5ThirdDenominator + '}$', '1M', '除法化為乘法並約簡'),
      step('5', '$=\\frac{−3}{' + q5Factor(0) + q5Factor(-1) + '}+\\frac{' + linearX(q5h + 2) + '}{' + linearX(q5h - 1) + '}$', '1M', '變號'),
      step('5', '$=\\frac{−3+(' + linearX(q5h) + ')(' + linearX(q5h + 2) + ')}{' + q5Factor(0) + q5Factor(-1) + '}$', '1M', 'L.C.M. 作公分母'),
      step('5', '$=\\frac{' + polyText([q5h * q5h + 2 * q5h - 3, 2 * q5h + 2, 1]) + '}{' + q5Factor(0) + q5Factor(-1) +
        '}=\\frac{' + q5Factor(3) + q5Factor(-1) + '}{' + q5Factor(0) + q5Factor(-1) + '}=\\frac{' + linearX(q5h + 3) + '}{' + linearX(q5h) + '}$ //', '1A'),
      step('6', '6(a)　設商式為 $px+q$', '1M', '設商式'),
      step('6', '$h(x)=g(x)(px+q)+(px+q)$', ''),
      step('6', '比較 $x^4$ 的係數：$4=4p$，$p=1$', '1M', '比較係數（任一項）'),
      step('6', '比較 $x$ 的係數：$' + fmt(q.q6XCoefficient) + '=' +
        signedTerms([[q.q6GCoefficients[1], 'q'], [q.q6GCoefficients[0], 'p'], [1, 'p']]) +
        '$，$q=' + fmt(h + 2) + '$', ''),
      step('6', '∴ 商式 $=' + q.q6Quotient + '$ //', '1A'),
      step('6', '6(b)　$h(x)=g(x)(' + q.q6Quotient + ')+(' + q.q6Quotient + ')$', ''),
      step('6', '$=' + factorWrap(polyText(q.q6FactorCoefficients)) + '(' + q.q6Quotient + ')$', '1M',
        '抽出 ' + q.q6Quotient),
      step('6', '$=' + q6Factorization + '$', ''),
      step('6', '$h(x)=0$ 的根為 $' + q.q6RootsText.join('、') + '$', '1M', '求根'),
      step('6', '∵ 有非整數根 $' + rootText(-3 / 2 - h) + '$ 及 $' + rootText(7 / 2 - h) + '$', ''),
      step('6', '∴ 不同意該宣稱 //', '1A')
    ];
    var currentPart = '';
    steps.forEach(function (item) {
      var text = item.text;
      if (/^1\(a\)/.test(text)) currentPart = '1a';
      else if (/^1\(b\)/.test(text)) currentPart = '1b';
      else if (/^2\s/.test(text)) currentPart = '2';
      else if (/^3\(a\)/.test(text)) currentPart = '3a';
      else if (/^3\(b\)/.test(text)) currentPart = '3b';
      else if (/^4\s/.test(text)) currentPart = '4';
      else if (/^5\s/.test(text)) currentPart = '5';
      else if (/^6\(a\)/.test(text)) currentPart = '6a';
      else if (/^6\(b\)/.test(text)) currentPart = '6b';
      item.part = currentPart;
    });
    return steps;
  }
  function weightsFor(steps) {
    var totalLines = steps.length, totalMarks = TOTAL_MARKS, counts = Object.create(null);
    steps.forEach(function (item) { counts[item.part] = (counts[item.part] || 0) + 1; });
    var answer = {};
    PART_ORDER.forEach(function (key) {
      var mark = MARKS[key] || (key.indexOf('6') === 0 ? 3 : 0);
      answer[key] = { weight: (counts[key] || 1) / totalLines + mark / totalMarks };
    });
    return answer;
  }
  function paperPages(q, steps) {
    var weights = weightsFor(steps), allocations = {};
    PAPER_GROUPS.forEach(function (group, pageIndex) {
      var sum = group.reduce(function (total, key) { return total + weights[key].weight; }, 0);
      group.forEach(function (key) {
        var cm = PAGE_SPACE_CM[pageIndex] * weights[key].weight / sum;
        allocations[key] = { weight: weights[key].weight, blankCm: Math.round(cm * 100) / 100 };
      });
    });
    function qBlock(number, label, text, marks, key, context) {
      return { kind: label ? 'subquestion' : 'question', number: String(number), label: label || undefined,
        text: text, marks: marks, examMarks: marks,
        answerLineCount: context ? 0 : Math.max(3, Math.round(allocations[key].blankCm / 0.77)),
        blankCm: context ? 0 : allocations[key].blankCm, blankCmGroup: context ? undefined : key };
    }
    var q3Context = qBlock(3, null, q.q3, 0, '3a', true);
    q3Context.pageBreakBefore = true;
    var q4Question = qBlock(4, null, q.q4, 3, '4');
    q4Question.pageBreakBefore = true;
    var q5Question = qBlock(5, null, q.q5Stem, 5, '5');
    q5Question.followupMath = q.q5Raw;
    var q6Context = qBlock(6, null, q.q6, 0, '6a', true);
    q6Context.pageBreakBefore = true;
    return {
      pages: [
        { withStudentInfo: true, blocks: [
          { kind: 'answerHeading', text: '甲部　基礎課題' },
          qBlock(1, null, q.q1, 0, '1a', true), qBlock(1, 'a', '把 $P(x)$ 按 $x$ 的降冪排列。', 1, '1a'), qBlock(1, 'b', '寫出 $P(x)$ 的次數及' + (q.q1TargetPower === 0 ? '' : ' ') + q.q1TargetQuestionLabel + '。', 1, '1b'), qBlock(2, null, q.q2, 2, '2')
        ] },
        { withStudentInfo: false, blocks: [q3Context, qBlock(3, 'a', '求 $a$ 及 $b$ 的值。', 3, '3a'), qBlock(3, 'b', '把 $g(x)$ 因式分解。', 2, '3b')] },
        { withStudentInfo: false, blocks: [
          { kind: 'answerHeading', text: '乙部　非基礎課題' }, q4Question, q5Question
        ] },
        { withStudentInfo: false, blocks: [q6Context,
          qBlock(6, 'a', '求當 $h(x)$ 除以 $g(x)$ 的商式。', null, '6a'),
          qBlock(6, 'b', '某人宣稱方程 $h(x)=0$ 的所有根均為整數。你是否同意？試解釋你的答案。', 6, '6b')
        ] }
      ], allocations: allocations
    };
  }
  function answerPages(steps) {
    var groups = [['1', '2'], ['3'], ['4', '5'], ['6']];
    return groups.map(function (group, index) {
      var blocks = steps.filter(function (item) { return group.indexOf(item.question) >= 0; }).map(function (item) {
        var block = { kind: 'answerStep', text: item.text, mark: item.mark, markLabel: item.markLabel };
        if (item.check) block.check = true;
        return block;
      });
      if (index === 0) blocks.unshift({ kind: 'answerHeading', text: '評分：M 為方法分；A 為答案分。' });
      if (index === 3) blocks.push({ kind: 'answerHeading', text: '總分：23 分（13M／10A）。' });
      return { withStudentInfo: false, blocks: blocks };
    });
  }
  function generate(versionInput) {
    var versionNumber = parseVersion(versionInput), params = sourceParams(versionNumber), q = buildQuestions(params);
    var steps = markingSteps(params, q), paper = paperPages(q, steps), totals = answerTotals(steps);
    var variationTypes = {};
    if (versionNumber > 1) PART_ORDER.forEach(function (key) {
      variationTypes[key] = key + '-candidate-' + versionNumber;
    });
    var answers = { q1a: q.q1Sorted, q1b: [q.q1Degree, q.q1TargetCoefficient], q2: q.q2Remainder,
      q3a: [q.q3Coefficients[2], q.q3Coefficients[1]], q3b: q.q3Roots,
      q4: [q.q4Hcf, q.q4Lcm], q5: q.q5Answer, q6a: q.q6Quotient, q6b: q.q6Roots };
    return { id: ID, grade: 's4', gradeLabel: '中四', subject: '數學', name: '4CD3 班測6 補測（多項式及分式）',
      version: 'V' + versionNumber, academicYear: '2026-2027', defaultClass: '4CD3', durationMinutes: 25,
      generalPaperHeaderParts: ['2026-2027', '中四數學', '班測 6（Ch4.5–4.6 及考試卷一 Q23）'],
      publicExamAnswerSpace: 'weighted-page-fill', publicExamAnswerGrouping: 'whole-question',
      suppressSectionContinuation: true,
      totalMarks: TOTAL_MARKS, marks: clone(MARKS), marking: clone(MARKING), params: Object.assign({}, params, { variationTypes: variationTypes }),
      questions: q, answers: answers, answerSteps: steps, paperPages: paper.pages, answerPages: answerPages(steps),
      pageCount: 4, markingTotals: totals, answerSpaceAllocations: paper.allocations };
  }
  function verify(versionInput) {
    try {
      var n = parseVersion(versionInput), result = generate(n), q = result.questions, errors = [];
      var totals = answerTotals(result.answerSteps);
      if (totals.M !== 13 || totals.A !== 10 || result.totalMarks !== 23) errors.push('mark-total');
      if (result.paperPages.length !== 4 || result.answerPages.length !== 4) errors.push('page-count');
      if (result.answers.q1a !== q.q1Sorted || result.answers.q1b[1] !== q.q1TargetCoefficient ||
          Math.abs(q.q2Polynomial.reduce(function (sum, coefficient, power) {
            return sum + coefficient * Math.pow(pairNumber(q.q2Root), power);
          }, 0) - q.q2Remainder) > 1e-8) errors.push('q1-q2-answer');
      var q1Terms = String(result.params.q1Data.expression).split(/(?=[+−-])/).filter(Boolean);
      var q1Powers = q1Terms.map(function (term) {
        if (term.indexOf('x') < 0) return 0;
        var exponent = term.match(/\^\{(\d+)\}/);
        return exponent ? Number(exponent[1]) : 1;
      });
      if (q1Powers.length < 4 || q1Powers.every(function (power, index) {
        return index === 0 || q1Powers[index - 1] > power;
      })) errors.push('q1-polynomial-already-descending');
      var q1PartBStem = result.paperPages[0].blocks.filter(function (block) {
        return block.kind === 'subquestion' && block.text.indexOf('寫出 $P(x)$ 的次數及') === 0;
      })[0];
      if (!q1PartBStem || /次數及\s+常數項/.test(q1PartBStem.text) ||
          (q.q1TargetPower === 1 && q1PartBStem.text.indexOf('$x$ 的係數') < 0)) {
        errors.push('q1-part-b-wording');
      }
      if (n > 1) {
        var termCount = q.q1Polynomial ? q.q1Polynomial.filter(function (value) { return value !== 0; }).length :
          result.params.q1Data.coefficients.filter(function (value) { return value !== 0; }).length;
        if ([3, 4].indexOf(q.q1Degree) < 0 || termCount < 4 || termCount > 5) errors.push('q1-generated-polynomial-range');
        if (Math.abs(q.q2Remainder - q.q2Polynomial[0]) < 1e-8) errors.push('q2-remainder-equals-constant');
      }
      if (Math.abs((q.q3Coefficients[0] + q.q3Coefficients[1] * q.q3Roots[0] + q.q3Coefficients[2] * q.q3Roots[0] ** 2 + q.q3Scale * q.q3Roots[0] ** 3)) > 1e-8) errors.push('q3-factor-root');
      var q3FactorRoot = q.q3Roots[0], q3RepeatedRoot = q.q3Roots[1];
      function evaluateQ3(x) {
        return q.q3Coefficients[0] + q.q3Coefficients[1] * x + q.q3Coefficients[2] * x * x + q.q3Coefficients[3] * x * x * x;
      }
      if (Math.abs(evaluateQ3(q3RepeatedRoot)) > 1e-8 || Math.abs(evaluateQ3(q3FactorRoot)) > 1e-8) errors.push('q3-factorization-roots');
      var q3RemainderRoot = -1 - result.params.shift;
      if (Math.abs(evaluateQ3(q3RemainderRoot) + 3 * q.q3Scale) > 1e-8) errors.push('q3-remainder-condition');
      if (q.q3.indexOf('$' + linearX(result.params.shift - 2) + '$') < 0 ||
          q.q3.indexOf('$' + linearX(result.params.shift + 1) + '$') < 0 ||
          q.q3.indexOf('$' + fmt(-3 * q.q3Scale) + '$') < 0) errors.push('q3-question-condition-text');
      var q3aEquation = normalisedEquation(q3FactorRoot, (-q3FactorRoot * q3FactorRoot * q3FactorRoot - q.q3Coefficients[0]) / q3FactorRoot);
      var q3bEquation = normalisedEquation(q3RemainderRoot, (-3 * q.q3Scale - q3RemainderRoot * q3RemainderRoot * q3RemainderRoot - q.q3Coefficients[0]) / q3RemainderRoot);
      var q3Determinant = q3aEquation.a * q3bEquation.b - q3bEquation.a * q3aEquation.b;
      var solvedA = (q3aEquation.right * q3bEquation.b - q3bEquation.right * q3aEquation.b) / q3Determinant;
      var solvedB = (q3aEquation.a * q3bEquation.right - q3bEquation.a * q3aEquation.right) / q3Determinant;
      if (!Number.isFinite(solvedA) || !Number.isFinite(solvedB) ||
          Math.abs(solvedA - q.q3Coefficients[2]) > 1e-8 || Math.abs(solvedB - q.q3Coefficients[1]) > 1e-8) errors.push('q3-solved-coefficients');
      if (result.answers.q5 !== fractionExpression(linearX(result.params.q5Shift + 3), linearX(result.params.q5Shift))) errors.push('q5-formula');
      [-2.713, -0.419, 0.127, 1.163, 2.389, 3.071].forEach(function (x) {
        var h5 = result.params.q5Shift;
        var numerator1 = 4 - h5 - x;
        var denominator1 = (x + h5 + 5) * (x + h5 - 1);
        var numerator2 = (x + h5) * (x + h5 - 4);
        var denominator2 = 3 * (x + h5 + 5);
        var numerator3 = x + h5 + 2;
        var denominator3 = 1 - h5 - x;
        var lhs = numerator1 / denominator1 / (numerator2 / denominator2) - numerator3 / denominator3;
        var rhs = (x + h5 + 3) / (x + h5);
        if (Math.abs(lhs - rhs) > 1e-8) errors.push('q5-algebraic-identity');
      });
      var q6ExtractionStep = result.answerSteps.filter(function (item) {
        return item.question === '6' && item.markLabel.indexOf('抽出 ') >= 0;
      })[0];
      if (!q6ExtractionStep || !/^\$=\(.+\)\([^$]+\)\$$/.test(q6ExtractionStep.text)) errors.push('q6-factor-parentheses');
      if (result.answerSpaceAllocations && Object.keys(result.answerSpaceAllocations).some(function (key) {
        return result.answerSpaceAllocations[key].blankCm <= 0 || result.answerSpaceAllocations[key].weight <= 0;
      })) errors.push('answer-space-allocation');
      if (n > 1) {
        var prev = generate(n - 1);
        Object.keys(result.params.variationTypes).forEach(function (key) {
          if (result.params.variationTypes[key] === prev.params.variationTypes[key]) errors.push(key + '-variation-repeat');
        });
      }
      return { valid: errors.length === 0, version: result.version, answers: result.answers,
        marks: result.marks, markingTotals: totals, reasons: errors };
    } catch (error) {
      return { valid: false, version: String(versionInput), answers: {}, marks: MARKS,
        markingTotals: { M: 0, A: 0 }, reasons: [error.message] };
    }
  }
  return { ID: ID, FIXED: { V1: FIXED_V1 }, MARKS: MARKS, MARKING: MARKING,
    generate: generate, verify: verify, parseVersion: parseVersion };
});
