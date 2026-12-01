(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.RetestS4ClassTest5 = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var ID = 's4-class-test-5';
  var MARKS = Object.freeze({ '1a': 1, '1b': 1, '2': 3, '3': 2, '4': 3,
    '5a': 2, '5b': 2, '6': 4, '7a': 3, '7bi': 2, '7bii': 2 });
  var MARKING = Object.freeze({
    '1a': Object.freeze({ M: 0, A: 1 }), '1b': Object.freeze({ M: 0, A: 1 }),
    '2': Object.freeze({ M: 1, A: 2 }), '3': Object.freeze({ M: 1, A: 1 }),
    '4': Object.freeze({ M: 2, A: 1 }), '5a': Object.freeze({ M: 1, A: 1 }),
    '5b': Object.freeze({ M: 1, A: 1 }), '6': Object.freeze({ M: 2, A: 2 }),
    '7a': Object.freeze({ M: 2, A: 1 }), '7bi': Object.freeze({ M: 1, A: 1 }),
    '7bii': Object.freeze({ M: 1, A: 1 })
  });
  var FIXED_V1 = Object.freeze({
    q1: Object.freeze({ coefficients: Object.freeze([-2, -1, 3, 7]), order: Object.freeze([2, 0, 3, 1]) }),
    q2: Object.freeze({ divisorConstant: 2, quotient: Object.freeze({ a: 3, b: 2, c: -1 }), remainder: 4 }),
    q3: Object.freeze({ coefficients: Object.freeze([1, 3, -5, 2]), c: 2 }),
    q4: Object.freeze({ a: 3, b: -2, c: 1, d: 5, k: -2, remainder: 4 }),
    q5: Object.freeze({ p: 3, q: 2, r: 3 }),
    q6: Object.freeze({ leading: 1, a: -2, b: -3, constant: 6, root: 2, divisorShift: 1 }),
    q7: Object.freeze({ m: 3, n: 10, k: 8 })
  });
  var ORIGINAL = Object.freeze({
    q1: Object.freeze({ coefficients: Object.freeze([-1, -2, 4, 6]), order: Object.freeze([0, 1, 2, 3]) }),
    q2: Object.freeze({ divisorConstant: 2, quotient: Object.freeze({ a: 2, b: -1, c: -1 }), remainder: 5 }),
    q3: Object.freeze({ coefficients: Object.freeze([1, -4, 2, -5]), c: 1 }),
    q4: Object.freeze({ a: 2, b: -3, c: 2, d: 4, k: -1, remainder: 10 }),
    q5: Object.freeze({ p: 2, q: 2, r: 3 }),
    q6: Object.freeze({ leading: 2, a: 3, b: 1, constant: -6, root: 1, divisorShift: 1 }),
    q7: Object.freeze({ m: 3, n: 8, k: 5 })
  });
  var CACHE = { 1: FIXED_V1 };
  var FRONTIER = 1;

  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function parseVersion(value) {
    var match = String(value == null ? '' : value).trim().match(/^V?([1-9][0-9]*)$/i);
    if (!match) throw new Error('Version must be a positive integer such as V1.');
    var number = Number(match[1]);
    if (!Number.isSafeInteger(number)) throw new Error('Version exceeds the safe integer range.');
    return number;
  }
  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { var remainder = a % b; a = b; b = remainder; }
    return a || 1;
  }
  function fraction(numerator, denominator) {
    var sign = numerator * denominator < 0 ? '-' : '';
    var n = Math.abs(numerator), d = Math.abs(denominator), divisor = gcd(n, d);
    n /= divisor; d /= divisor;
    return d === 1 ? sign + n : sign + '\\frac{' + n + '}{' + d + '}';
  }
  function hash32(text) {
    var hash = 2166136261;
    for (var index = 0; index < text.length; index += 1) {
      hash ^= text.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }
  function rngFor(seed) {
    var state = hash32(seed) || 0x6d2b79f5;
    return function (min, max) {
      state ^= state << 13; state ^= state >>> 17; state ^= state << 5; state >>>= 0;
      return min + (state % (max - min + 1));
    };
  }
  function nonzero(rng, min, max) {
    var value = 0;
    while (value === 0) value = rng(min, max);
    return value;
  }
  function term(coefficient, power) {
    if (!coefficient) return '';
    var variable = power === 0 ? '' : power === 1 ? 'x' : 'x^{' + power + '}';
    var magnitude = Math.abs(coefficient);
    return (coefficient < 0 ? '-' : '+') +
      (variable && magnitude === 1 ? '' : String(magnitude)) + variable;
  }
  function polynomial(coefficients) {
    var terms = coefficients.map(function (coefficient, index) {
      return term(coefficient, coefficients.length - index - 1);
    }).filter(Boolean);
    if (!terms.length) return '0';
    return (terms[0].charAt(0) === '+' ? terms[0].slice(1) : terms[0]) + terms.slice(1).join('');
  }
  function coefficientText(coefficient, variable) {
    if (!coefficient) return '0';
    var magnitude = Math.abs(coefficient), base = (magnitude === 1 ? '' : magnitude) + variable;
    return coefficient < 0 ? '-' + base : base;
  }
  function signedInteger(value) { return value < 0 ? '−' + Math.abs(value) : String(value); }
  function substitutionValue(value) { return '(' + signedInteger(value) + ')'; }
  function substitutionExpression(terms, value) {
    var argument = substitutionValue(value);
    return terms.filter(function (termValue) {
      return termValue.coefficient !== 0;
    }).map(function (termValue, index) {
      var coefficient = termValue.coefficient;
      var negative = typeof coefficient === 'number' && coefficient < 0;
      var magnitude = typeof coefficient === 'number' ? Math.abs(coefficient) : coefficient;
      var factor = termValue.power === 0 ? '' : termValue.power === 1 ? argument : argument + '^{' + termValue.power + '}';
      var coefficientPart = termValue.power > 0 && String(magnitude) === '1' ? '' : String(magnitude);
      var sign = index === 0 ? (negative ? '−' : '') : (negative ? '−' : '+');
      return sign + coefficientPart + factor;
    }).join('') || '0';
  }
  function substitutionEquation(name, terms, value) {
    return name + '(' + signedInteger(value) + ')=' + substitutionExpression(terms, value);
  }
  function linearCombinationText(terms) {
    return terms.filter(function (termValue) { return termValue.coefficient !== 0; }).map(function (termValue, index) {
      var coefficient = termValue.coefficient, negative = coefficient < 0, magnitude = Math.abs(coefficient);
      return (index === 0 ? (negative ? '−' : '') : (negative ? '−' : '+')) +
        (magnitude === 1 ? '' : magnitude) + termValue.variable;
    }).join('') || '0';
  }
  function linearDivisor(root) { return root >= 0 ? 'x-' + root : 'x+' + Math.abs(root); }
  function polynomialSubstitutionTerms(coefficients) {
    return coefficients.map(function (coefficient, index) {
      return { coefficient: coefficient, power: coefficients.length - index - 1 };
    });
  }
  function shuffled(rng, length) {
    var order = [];
    for (var index = 0; index < length; index += 1) order.push(index);
    for (var cursor = length - 1; cursor > 0; cursor -= 1) {
      var other = rng(0, cursor), swap = order[cursor];
      order[cursor] = order[other]; order[other] = swap;
    }
    return order;
  }
  function q1Input(params) {
    return params.q1.order.map(function (index) {
      return term(params.q1.coefficients[index], 3 - index);
    }).join('').replace(/^\+/, '');
  }
  function q1Sorted(params) { return polynomial(params.q1.coefficients); }
  function q1X2(params) { return params.q1.coefficients[1]; }
  function q2DividendCoefficients(params) {
    var quotient = params.q2.quotient, c = params.q2.divisorConstant;
    return [quotient.a, quotient.b - quotient.a * c,
      quotient.c - quotient.b * c, params.q2.remainder - quotient.c * c];
  }
  function q2Quotient(params) {
    return polynomial([params.q2.quotient.a, params.q2.quotient.b, params.q2.quotient.c]);
  }
  function q3Remainder(params) {
    var c = params.q3.c, x = -c, coefficients = params.q3.coefficients;
    return coefficients[0] * x * x * x + coefficients[1] * x * x + coefficients[2] * x + coefficients[3];
  }
  function q4K(params) { return params.q4.k; }
  function q5K(params) { return params.q5.q + params.q5.r - params.q5.p; }
  function q5Coefficients(params) {
    var p = params.q5.p, q = params.q5.q, r = params.q5.r;
    return [1, q + r - p, q * r - p * (q + r), -p * q * r];
  }
  function q5FactorText(params) {
    return '(x-' + params.q5.p + ')(x+' + params.q5.q + ')(x+' + params.q5.r + ')';
  }
  function q6Remainder(params) {
    var a = params.q6, x = -a.divisorShift;
    return a.leading * x * x * x + a.a * x * x + a.b * x + a.constant;
  }
  function q7Discriminant(params) { return params.q7.n * params.q7.n - 4 * params.q7.m * params.q7.k; }
  function integerSqrt(value) { var root = Math.floor(Math.sqrt(value)); return root * root === value ? root : -1; }
  function q7DifferenceSquared(params) {
    var d = integerSqrt(q7Discriminant(params));
    return fraction(params.q7.n * d, params.q7.m * params.q7.m);
  }
  function q7Formula(params) {
    var q = params.q7;
    return '\\frac{' + (q.n * q.n) + '-' + (4 * q.m) + 'k}{' + q.m * q.m + '}';
  }
  function answersFor(params) {
    return {
      q1a: q1Sorted(params), q1b: '3|' + q1X2(params),
      q2a: q2Quotient(params), q2b: String(params.q2.remainder),
      q3: String(q3Remainder(params)), q4: String(q4K(params)),
      q5a: String(q5K(params)), q5b: q5FactorText(params),
      q6: params.q6.a + '|' + params.q6.b,
      q7a: q7Formula(params),
      q7bi: String(params.q7.k), q7bii: '1'
    };
  }
  function isSameAnswer(key, candidate, baseline) {
    return String(candidate[key]) === String(baseline[key]);
  }
  function noRepeat(key, value, previous) {
    var original = answersFor(ORIGINAL), fixed = answersFor(FIXED_V1);
    return String(value) !== String(original[key]) && String(value) !== String(fixed[key]) &&
      (!previous || String(value) !== String(answersFor(previous)[key]));
  }
  function selectCandidate(version, key, candidates, previous, signature) {
    if (!candidates.length) throw new Error('No candidates for ' + key + '.');
    var start = rngFor(ID + '|V' + version + '|' + key)(0, candidates.length - 1);
    for (var offset = 0; offset < candidates.length; offset += 1) {
      var candidate = candidates[(start + offset) % candidates.length];
      if (signature(candidate).every(function (entry) { return noRepeat(entry.key, entry.value, previous); })) {
        return clone(candidate);
      }
    }
    throw new Error('No non-repeating candidate remains for V' + version + ' ' + key + '.');
  }
  function randomQ1(version, previous) {
    var rng = rngFor(ID + '|V' + version + '|q1');
    for (var attempt = 0; attempt < 1000; attempt += 1) {
      var coefficients = [nonzero(rng, -9, 9), nonzero(rng, -9, 9), nonzero(rng, -9, 9), nonzero(rng, -9, 9)];
      var candidate = { q1: { coefficients: coefficients, order: shuffled(rng, 4) } };
      if (noRepeat('q1a', q1Sorted(candidate), previous) &&
          noRepeat('q1b', '3|' + q1X2(candidate), previous)) return candidate.q1;
    }
    throw new Error('Could not generate a unique Q1 for V' + version + '.');
  }
  function randomQ2(version, previous) {
    var rng = rngFor(ID + '|V' + version + '|q2');
    for (var attempt = 0; attempt < 5000; attempt += 1) {
      var candidate = { q2: { divisorConstant: rng(-3, 3), quotient: {
        a: nonzero(rng, -5, 5), b: rng(-5, 5), c: rng(-5, 5)
      }, remainder: nonzero(rng, -9, 9) } };
      if (candidate.q2.divisorConstant === 0) continue;
      if (noRepeat('q2a', q2Quotient(candidate), previous) &&
          noRepeat('q2b', String(candidate.q2.remainder), previous)) return candidate.q2;
    }
    throw new Error('Could not generate a unique Q2 for V' + version + '.');
  }
  function randomQ3(version, previous) {
    var rng = rngFor(ID + '|V' + version + '|q3');
    for (var attempt = 0; attempt < 5000; attempt += 1) {
      var candidate = { q3: { c: nonzero(rng, -3, 3), coefficients: [
        rng(-9, 9), rng(-9, 9), rng(-9, 9), rng(-9, 9)
      ] } };
      var remainder = q3Remainder(candidate);
      if (Math.abs(remainder) <= 60 && noRepeat('q3', String(remainder), previous)) return candidate.q3;
    }
    throw new Error('Could not generate a unique Q3 for V' + version + '.');
  }
  function randomQ4(version, previous) {
    var rng = rngFor(ID + '|V' + version + '|q4');
    for (var attempt = 0; attempt < 5000; attempt += 1) {
      var k = nonzero(rng, -6, 6), divisor = nonzero(rng, -3, 3);
      var a = nonzero(rng, -6, 6), b = nonzero(rng, -6, 6), d = nonzero(rng, -6, 6);
      var remainder = a * divisor * divisor * divisor + k * divisor * divisor + b * divisor + d;
      var candidate = { q4: { a: a, b: b, c: divisor, d: d, k: k, remainder: remainder } };
      if (noRepeat('q4', String(k), previous)) return candidate.q4;
    }
    throw new Error('Could not generate a unique Q4 for V' + version + '.');
  }
  function randomQ5(version, previous) {
    var candidates = [];
    for (var p = 1; p <= 5; p += 1) {
      for (var q = 1; q <= 5; q += 1) {
        for (var r = 1; r <= 5; r += 1) {
          if (q !== r) candidates.push({ q5: { p: p, q: q, r: r } });
        }
      }
    }
    return selectCandidate(version, 'q5', candidates, previous, function (candidate) {
      return [{ key: 'q5a', value: String(q5K(candidate)) },
        { key: 'q5b', value: q5FactorText(candidate) }];
    }).q5;
  }
  function randomQ6(version, previous) {
    var rng = rngFor(ID + '|V' + version + '|q6');
    for (var attempt = 0; attempt < 12000; attempt += 1) {
      var leading = rng(1, 2), a = rng(-6, 6), b = rng(-6, 6);
      var root = nonzero(rng, -3, 3), divisorShift = nonzero(rng, -3, 3);
      if (root + divisorShift === 0) continue;
      var rootValue = leading * root * root * root + a * root * root + b * root + 6;
      if (rootValue !== 0) continue;
      var candidate = { q6: { leading: leading, a: a, b: b, constant: 6,
        root: root, divisorShift: divisorShift } };
      if (Math.abs(a) <= 6 && Math.abs(b) <= 6 && noRepeat('q6', a + '|' + b, previous)) return candidate.q6;
    }
    throw new Error('Could not generate a unique Q6 for V' + version + '.');
  }
  function q7Candidates() {
    var candidates = [];
    for (var m = 2; m <= 4; m += 1) {
      for (var n = 5; n <= 12; n += 1) {
        for (var k = -12; k <= 24; k += 1) {
          var discriminant = n * n - 4 * m * k, root = integerSqrt(discriminant);
          if (root > 0 && discriminant >= 0 && (n + root) / (2 * m) > (n - root) / (2 * m)) {
            candidates.push({ q7: { m: m, n: n, k: k } });
          }
        }
      }
    }
    return candidates;
  }
  var Q7_POOL = q7Candidates();
  function randomQ7(version, previous) {
    return selectCandidate(version, 'q7', Q7_POOL, previous, function (candidate) {
      return [{ key: 'q7a', value: q7Formula(candidate) },
        { key: 'q7bi', value: String(candidate.q7.k) }];
    }).q7;
  }
  function generatedParams(version, previous) {
    return {
      q1: randomQ1(version, previous), q2: randomQ2(version, previous),
      q3: randomQ3(version, previous), q4: randomQ4(version, previous),
      q5: randomQ5(version, previous), q6: randomQ6(version, previous),
      q7: randomQ7(version, previous)
    };
  }
  function parametersFor(version) {
    while (FRONTIER < version) {
      var next = FRONTIER + 1;
      CACHE[next] = generatedParams(next, CACHE[FRONTIER]);
      FRONTIER = next;
    }
    return clone(CACHE[version]);
  }
  function q2Question(params) {
    var c = params.q2.divisorConstant;
    var divisor = c > 0 ? 'x-' + c : 'x+' + Math.abs(c);
    return '用長除法，求 $' + polynomial(q2DividendCoefficients(params)) + '$ 除以 $' + divisor + '$ 的商式及餘式。';
  }
  function q3Question(params) {
    var c = params.q3.c, divisor = linearDivisor(-c);
    return '求 $' + polynomial(params.q3.coefficients) + '$ 除以 $' + divisor + '$ 的餘式。';
  }
  function q4Question(params) {
    var q = params.q4, divisor = linearDivisor(q.c);
    var expression = term(q.a, 3).replace(/^\+/, '') + '+kx^{2}' + term(q.b, 1) + term(q.d, 0);
    return '已知 $' + expression + '$ 除以 $' + divisor +
      '$ 的餘式為 $' + q.remainder + '$，求 $k$ 的值。';
  }
  function q5Question(params) {
    var coefficients = q5Coefficients(params);
    return '已知 $x-' + params.q5.p + '$ 是 $f(x)=x^{3}+kx^{2}' +
      term(coefficients[2], 1) + term(coefficients[3], 0) +
      '$ 的因式，其中 $k$ 為常數。求 $k$ 的值。';
  }
  function q6Question(params) {
    var q = params.q6, leading = q.leading === 1 ? '' : String(q.leading);
    var polynomialText = leading + 'x^{3}+ax^{2}+bx+6';
    var remainderDivisor = linearDivisor(-q.divisorShift);
    var factor = linearDivisor(q.root);
    return '已知 $g(x)=' + polynomialText + '$，其中 $a$ 及 $b$ 為常數。若 $' + factor +
      '$ 是 $g(x)$ 的因式，且 $g(x)$ 除以 $' + remainderDivisor + '$ 的餘式為 $' +
      q6Remainder(params) + '$，求 $a$ 及 $b$ 的值。';
  }
  function q7Question(params) {
    var q = params.q7;
    return {
      a: '已知 $\\alpha$ 及 $\\beta$ 為 $' + q.m + 'x^{2}-' + q.n + 'x+k=0$ 的根，其中 $k$ 為實常數。以 $k$ 表 $({\\alpha}-\\beta)^2$。',
      b: '假設 $\\alpha-\\beta>0$ 及 $\\alpha^2-\\beta^2=' + q7DifferenceSquared(params) + '$。',
      bi: '求 $k$ 的值。',
      bii: '求最小正整數 $a$，使得 $y=' + q.m + 'x^2-' + q.n + 'x+k-a$ 的圖像與 $x$ 軸相交。'
    };
  }
  function questionText(params) {
    var q1 = params.q1;
    return {
      q1a: '設多項式 $P(x)=' + q1Input(params) + '$。把 $P(x)$ 按 $x$ 的降冪排列。',
      q1b: '寫出 $P(x)$ 的次數及 $x^2$ 的係數。',
      q2: q2Question(params), q3: q3Question(params), q4: q4Question(params),
      q5: q5Question(params), q6: q6Question(params), q7: q7Question(params).a,
      q7b: q7Question(params).b, q7bi: q7Question(params).bi, q7bii: q7Question(params).bii
    };
  }
  function answers(params) {
    return {
      q1a: q1Sorted(params), q1b: '3|' + q1X2(params),
      q2a: q2Quotient(params), q2b: String(params.q2.remainder),
      q3: String(q3Remainder(params)), q4: String(q4K(params)),
      q5a: String(q5K(params)), q5b: q5FactorText(params),
      q6: params.q6.a + '|' + params.q6.b, q7a: q7Formula(params),
      q7bi: String(params.q7.k), q7bii: '1'
    };
  }
  function answerSteps(params) {
    var q1 = params.q1, q2 = params.q2, q3 = params.q3, q4 = params.q4;
    var divisor = linearDivisor(q2.divisorConstant);
    var quotient = q2Quotient(params), rem3 = q3Remainder(params), q5 = params.q5;
    var q2FirstRemainder = polynomial([0, q2.quotient.b,
      q2.quotient.c - q2.quotient.b * q2.divisorConstant,
      q2.remainder - q2.quotient.c * q2.divisorConstant]);
    var q2SecondRemainder = polynomial([0, 0, q2.quotient.c,
      q2.remainder - q2.quotient.c * q2.divisorConstant]);
    var q6 = params.q6, q7 = params.q7, delta = integerSqrt(q7Discriminant(params));
    var q6RemainderRoot = -q6.divisorShift;
    var q6RemainderEquation = substitutionEquation('g', [
      { coefficient: q6.leading, power: 3 }, { coefficient: 'a', power: 2 },
      { coefficient: 'b', power: 1 }, { coefficient: q6.constant, power: 0 }
    ], q6RemainderRoot);
    var q6SimplifiedRemainderEquation = linearCombinationText([
      { coefficient: q6RemainderRoot * q6RemainderRoot, variable: 'a' },
      { coefficient: q6RemainderRoot, variable: 'b' }
    ]) + '=' + signedInteger(q6Remainder(params) - q6.leading * Math.pow(q6RemainderRoot, 3) - q6.constant);
    var q7Delta = fraction(delta, q7.m), q7Sum = fraction(q7.n, q7.m);
    var q7DeltaValue = q7DifferenceSquared(params);
    var steps = [
      { question: '1', text: '1(a)　按 $x$ 的降冪排列：$P(x)=' + q1Sorted(params) + '$。', mark: '(1A)' },
      { question: '1', text: '1(b)　$P(x)$ 的次數是 $3$；$x^2$ 的係數是 $' + q1X2(params) + '$。', mark: '(1A)' },
      { question: '2', text: '2　首項相除：$' + coefficientText(q2.quotient.a, 'x^{3}') + '\\div x=' + coefficientText(q2.quotient.a, 'x^{2}') + '$。', mark: '(1M)' },
      { question: '2', text: '　　　相乘並相減：$' + polynomial(q2DividendCoefficients(params)) + '-(' +
        divisor + ')(' + coefficientText(q2.quotient.a, 'x^{2}') + ')=' + q2FirstRemainder + '$。', mark: '' },
      { question: '2', text: '　　　再除首項：$' + coefficientText(q2.quotient.b, 'x^{2}') + '\\div x=' +
        coefficientText(q2.quotient.b, 'x') + '$；相乘並相減：$' + q2FirstRemainder + '-(' +
        divisor + ')(' + coefficientText(q2.quotient.b, 'x') + ')=' + q2SecondRemainder + '$。', mark: '' },
      { question: '2', text: '　　　最後一項：$' + coefficientText(q2.quotient.c, 'x') + '\\div x=' +
        q2.quotient.c + '$；$' + q2SecondRemainder + '-(' + divisor + ')(' +
        q2.quotient.c + ')=' + q2.remainder + '$。', mark: '' },
      { question: '2', text: '　　　商式為 $' + quotient + '$。', mark: '(1A)' },
      { question: '2', text: '　　　餘式為 $' + q2.remainder + '$。', mark: '(1A)' },
      { question: '3', text: '3　餘式定理：$' + substitutionEquation('P', polynomialSubstitutionTerms(q3.coefficients), -q3.c) + '=' + rem3 + '$。', mark: '(1M)(1A)' },
      { question: '4', text: '4　餘式定理：$' + substitutionExpression([
        { coefficient: q4.a, power: 3 }, { coefficient: 'k', power: 2 },
        { coefficient: q4.b, power: 1 }, { coefficient: q4.d, power: 0 }
      ], q4.c) + '=' + q4.remainder + '$。', mark: '(1M)' },
      { question: '4', text: '　　　解得 $k=' + q4.k + '$。', mark: '(1M)(1A)' },
      { question: '5', text: '5(a)　由因式定理，$f(' + q5.p + ')=0$，即 $' + substitutionExpression([
        { coefficient: 1, power: 3 }, { coefficient: 'k', power: 2 },
        { coefficient: q5Coefficients(params)[2], power: 1 }, { coefficient: q5Coefficients(params)[3], power: 0 }
      ], q5.p) + '=0$。', mark: '(1M)' },
      { question: '5', text: '　　　解得 $k=' + q5K(params) + '$。', mark: '(1A)' },
      { question: '5', text: '5(b)　提出已知因式並分解二次因式：$f(x)=' + q5FactorText(params) + '$。', mark: '(1M)(1A)' },
      { question: '6', text: '6　因式定理給出 $' + substitutionEquation('g', [
        { coefficient: q6.leading, power: 3 }, { coefficient: 'a', power: 2 },
        { coefficient: 'b', power: 1 }, { coefficient: q6.constant, power: 0 }
      ], q6.root) + '=0$。', mark: '(1M)' },
      { question: '6', text: '　　　餘式定理給出 $' + q6RemainderEquation + '=' + q6Remainder(params) + '$，即 $' +
        q6SimplifiedRemainderEquation + '$。', mark: '(1M)' },
      { question: '6', text: '　　　解這兩條線性方程，得 $a=' + q6.a + '$ 及 $b=' + q6.b + '$。', mark: '(1A)(1A)' },
      { question: '7', text: '7(a)　根與係數關係：$\\alpha+\\beta=' + q7Sum + '$，$\\alpha\\beta=\\frac{k}{' + q7.m + '}$。', mark: '(1M)' },
      { question: '7', text: '　　　$(' + '\\alpha-\\beta)^2=(\\alpha+\\beta)^2-4\\alpha\\beta$', mark: '(1M)' },
      { question: '7', text: '　　　$=\\left(\\frac{' + q7.n + '}{' + q7.m + '}\\right)^2-\\frac{4k}{' + q7.m + '}=' + q7Formula(params) + '$。', mark: '(1A)' },
      { question: '7', text: '7(b)(i)　$\\alpha^2-\\beta^2=(\\alpha-\\beta)(\\alpha+\\beta)=' + q7DeltaValue + '$，而 $\\alpha-\\beta=' + q7Delta + '$。', mark: '(1M)' },
      { question: '7', text: '　　　由 $(' + q7Delta + ')^2=\\left(\\frac{' + q7.n + '}{' + q7.m + '}\\right)^2-\\frac{4k}{' + q7.m + '}$，解得 $k=' + q7.k + '$。', mark: '(1A)' },
      { question: '7', text: '7(b)(ii)　與 $x$ 軸相交須 $\\Delta=' + q7.n + '^2-4(' + q7.m + ')(' + q7.k + '-a)\\geq0$，故 $a\\geq -' +
        fraction(q7Discriminant(params), 4 * q7.m) + '$。', mark: '(1M)' },
      { question: '7', text: '　　　最小正整數 $a=1$。', mark: '(1A)' }
    ];
    return steps;
  }
  function paperPages(params, questions) {
    function q(number, label, key, marks, lines) {
      return { kind: 'question', number: String(number), subquestionLabel: label || undefined,
        text: questions[key], marks: marks, answerLineCount: lines || 2 };
    }
    function sub(label, text, marks, lines) {
      return { kind: 'subquestion', label: label, alignWithQuestion: true,
        text: text, marks: marks, answerLineCount: lines || 2 };
    }
    var q1 = [q(1, 'a', 'q1a', MARKS['1a'], 1), sub('b', questions.q1b, MARKS['1b'], 1)];
    var q2 = [q(2, null, 'q2', MARKS['2'], 7)];
    var q3q4q5 = [q(3, null, 'q3', MARKS['3'], 3), q(4, null, 'q4', MARKS['4'], 3),
      q(5, 'a', 'q5', MARKS['5a'], 2)];
    q3q4q5.push(sub('b', '把 $f(x)$ 因式分解。', MARKS['5b'], 3));
    var q6q7a = [q(6, null, 'q6', MARKS['6'], 5), q(7, 'a', 'q7', MARKS['7a'], 4)];
    var q7b = [q(7, 'b', 'q7b', 0, 1), sub('i', questions.q7bi, MARKS['7bi'], 3),
      sub('ii', questions.q7bii, MARKS['7bii'], 3)];
    return [
      { withStudentInfo: true, blocks: q1.concat(q2) },
      { withStudentInfo: false, blocks: q3q4q5 },
      { withStudentInfo: false, blocks: q6q7a },
      { withStudentInfo: false, blocks: q7b }
    ];
  }
  function answerPages(steps) {
    var first = steps.filter(function (step) { return ['1', '2', '3', '4'].indexOf(step.question) >= 0; });
    var second = steps.filter(function (step) { return ['5', '6', '7'].indexOf(step.question) >= 0; });
    function blocks(items) {
      return items.map(function (step) { return { kind: 'answerStep', text: step.text, mark: step.mark }; });
    }
    return [
      { withStudentInfo: false, blocks: [{ kind: 'answerHeading', text: '評分：M 為方法分；A 為答案分。' }].concat(blocks(first)) },
      { withStudentInfo: false, blocks: [{ kind: 'answerHeading', text: '評分參考（續）' }].concat(blocks(second), [
        { kind: 'answerHeading', text: '總分：25 分（12M／13A）。' }
      ]) }
    ];
  }
  function markingTotals(steps) {
    return steps.reduce(function (totals, step) {
      var matches = String(step.mark || '').match(/\((\d+)(M|A)\)/g) || [];
      matches.forEach(function (match) {
        var parsed = match.match(/\((\d+)(M|A)\)/);
        totals[parsed[2]] += Number(parsed[1]);
      });
      return totals;
    }, { M: 0, A: 0 });
  }
  function validateParams(params, version) {
    var errors = [];
    var q1 = params.q1, q2 = params.q2, q3 = params.q3, q4 = params.q4;
    if (q1.coefficients.length !== 4 || q1.coefficients.some(function (coefficient) {
      return !Number.isInteger(coefficient) || coefficient === 0 || coefficient < -9 || coefficient > 9;
    }) || q1.order.slice().sort().join(',') !== '0,1,2,3') errors.push('q1-coefficients-order');
    var quotient = q2.quotient, dividend = q2DividendCoefficients(params);
    if (Math.abs(q2.divisorConstant) < 1 || Math.abs(q2.divisorConstant) > 3 ||
        !Number.isInteger(quotient.a) || quotient.a === 0 || Math.abs(quotient.a) > 5 ||
        Math.abs(quotient.b) > 5 || Math.abs(quotient.c) > 5 || q2.remainder === 0 || Math.abs(q2.remainder) > 9 ||
        dividend[0] !== quotient.a ||
        (dividend[0] * Math.pow(q2.divisorConstant, 3) + dividend[1] * Math.pow(q2.divisorConstant, 2) +
          dividend[2] * q2.divisorConstant + dividend[3]) !== q2.remainder) errors.push('q2-long-division');
    if (Math.abs(q3Remainder(params)) > 60 || !Number.isInteger(q3Remainder(params))) errors.push('q3-remainder');
    var q4Unique = q4.c * q4.c !== 0 && q4.a * Math.pow(q4.c, 3) + q4.k * q4.c * q4.c +
      q4.b * q4.c + q4.d === q4.remainder;
    if (!q4Unique || !Number.isInteger(q4.k) || q4.k === 0 || Math.abs(q4.k) > 6) errors.push('q4-unique-k');
    if (params.q5.p < 1 || params.q5.p > 5 || params.q5.q < 1 || params.q5.q > 5 ||
        params.q5.r < 1 || params.q5.r > 5 || params.q5.q === params.q5.r) errors.push('q5-factors');
    var q6 = params.q6, det = -q6.root * q6.divisorShift * (q6.root + q6.divisorShift);
    if ([1, 2].indexOf(q6.leading) < 0 || Math.abs(q6.a) > 6 || Math.abs(q6.b) > 6 ||
        q6.constant !== 6 || det === 0 || q6.leading * Math.pow(q6.root, 3) + q6.a * q6.root * q6.root +
        q6.b * q6.root + q6.constant !== 0 || q6Remainder(params) !==
        q6.leading * Math.pow(-q6.divisorShift, 3) + q6.a * q6.divisorShift * q6.divisorShift -
          q6.b * q6.divisorShift + q6.constant) errors.push('q6-unique-solution');
    var q7 = params.q7, disc = q7Discriminant(params), root = integerSqrt(disc);
    if (q7.m < 2 || q7.m > 4 || q7.n < 5 || q7.n > 12 || root <= 0 || disc < 0 ||
        !Number.isFinite((q7.n + root) / (2 * q7.m)) ||
        !Number.isFinite((q7.n - root) / (2 * q7.m))) errors.push('q7-rational-roots');
    if (version > 1) {
      var previous = parametersFor(version - 1), currentAnswers = answers(params), previousAnswers = answers(previous);
      ['q1a', 'q1b', 'q2a', 'q2b', 'q3', 'q4', 'q5a', 'q5b', 'q6', 'q7a', 'q7bi'].forEach(function (key) {
        if (currentAnswers[key] === previousAnswers[key]) errors.push(key + '-adjacent-repeat');
      });
      var orig = answers(ORIGINAL), fixed = answers(FIXED_V1);
      ['q1a', 'q1b', 'q2a', 'q2b', 'q3', 'q4', 'q5a', 'q5b', 'q6', 'q7a', 'q7bi'].forEach(function (key) {
        if (currentAnswers[key] === orig[key] || currentAnswers[key] === fixed[key]) errors.push(key + '-baseline-repeat');
      });
    }
    return { valid: errors.length === 0, reasons: errors,
      algebra: { q2Dividend: dividend, q3Remainder: q3Remainder(params), q4K: q4.k,
        q5Coefficients: q5Coefficients(params), q6Remainder: q6Remainder(params),
        q7Discriminant: disc, q7DifferenceSquared: q7DifferenceSquared(params) } };
  }
  function generate(versionInput) {
    var number = parseVersion(versionInput), version = 'V' + number;
    var params = parametersFor(number), validation = validateParams(params, number);
    if (!validation.valid) throw new Error(version + ' failed verification: ' + validation.reasons.join(', '));
    var questions = questionText(params), resultAnswers = answers(params), steps = answerSteps(params);
    var pages = paperPages(params, questions);
    return {
      id: ID, version: version, name: '4CD3 班測5 補測（多項式）', academicYear: '2026-2027',
      gradeLabel: '中四', subject: '數學', defaultClass: '4CD3', durationMinutes: 25,
      totalMarks: 25, marks: Object.assign({}, MARKS), marking: MARKING, params: params,
      questions: questions, answers: resultAnswers, answerSteps: steps,
      paperPages: pages, answerPages: answerPages(steps), pageCount: pages.length
    };
  }
  function verify(versionInput) {
    try {
      var number = parseVersion(versionInput), result = generate(number);
      var validation = validateParams(result.params, number), totals = markingTotals(result.answerSteps);
      var errors = validation.reasons.slice();
      if (result.totalMarks !== 25 || totals.M !== 12 || totals.A !== 13) errors.push('mark-total');
      if (result.paperPages.length !== 4 || result.answerPages.length !== 2) errors.push('page-count');
      if (result.answers.q7bii !== '1') errors.push('q7-minimum-positive-integer');
      return { valid: errors.length === 0, version: result.version, answers: result.answers,
        marks: result.marks, markingTotals: totals, reasons: errors, algebra: validation.algebra };
    } catch (error) {
      return { valid: false, version: String(versionInput), answers: {}, marks: MARKS,
        markingTotals: { M: 0, A: 0 }, reasons: [error.message] };
    }
  }
  return { ID: ID, FIXED: { V1: FIXED_V1 }, MARKS: MARKS, MARKING: MARKING,
    generate: generate, verify: verify };
});
