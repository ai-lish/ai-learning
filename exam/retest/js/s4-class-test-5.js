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
  function multiplyPolynomials(left, right) {
    var product = new Array(left.length + right.length - 1).fill(0);
    left.forEach(function (a, i) {
      right.forEach(function (b, j) { product[i + j] += a * b; });
    });
    return product;
  }
  function coefficientText(coefficient, variable) {
    if (!coefficient) return '0';
    var magnitude = Math.abs(coefficient), base = (magnitude === 1 ? '' : magnitude) + variable;
    return coefficient < 0 ? '-' + base : base;
  }
  function signedInteger(value) { return value < 0 ? '−' + Math.abs(value) : String(value); }
  function rationalText(value) {
    for (var denominator = 1; denominator <= 64; denominator *= 2) {
      var numerator = Math.round(value * denominator);
      if (Math.abs(value * denominator - numerator) < 1e-9) {
        return fraction(numerator, denominator).replace(/^-/, '−');
      }
    }
    return signedInteger(value);
  }
  function substitutionValue(value) { return '(' + rationalText(value) + ')'; }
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
  function q3SubstitutionEquation(params) {
    var root = q3Root(params), rootText = Math.abs(root) === 0.5 ?
      (root < 0 ? '-\\frac12' : '\\frac12') : signedInteger(root);
    var argument = '(' + rootText + ')';
    var expression = polynomialSubstitutionTerms(params.q3.coefficients).filter(function (item) {
      return item.coefficient !== 0;
    }).map(function (item, index) {
      var negative = item.coefficient < 0, magnitude = Math.abs(item.coefficient);
      var sign = index === 0 ? (negative ? '-' : '') : (negative ? '-' : '+');
      return sign + (magnitude === 1 && item.power > 0 ? '' : magnitude) +
        (item.power === 0 ? '' : argument + (item.power === 1 ? '' : '^{' + item.power + '}'));
    }).join('') || '0';
    return 'P(' + rootText + ')=' + expression;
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
    var degree = params.q1.coefficients.length - 1;
    return params.q1.order.map(function (index) {
      return term(params.q1.coefficients[index], degree - index);
    }).join('').replace(/^\+/, '');
  }
  function q1Sorted(params) { return polynomial(params.q1.coefficients); }
  function q1X2(params) {
    var degree = params.q1.coefficients.length - 1;
    return params.q1.coefficients[degree - 2] || 0;
  }
  function q1Degree(params) { return params.q1.coefficients.length - 1; }
  function q1Property(params) { return params.q1.property || 'x2'; }
  function q1PropertyValue(params) {
    var property = q1Property(params), coefficients = params.q1.coefficients;
    if (property === 'degree') return q1Degree(params);
    if (property === 'leading') return coefficients[0];
    if (property === 'x2') return q1X2(params);
    if (property === 'x') return coefficients[coefficients.length - 2] || 0;
    return coefficients[coefficients.length - 1];
  }
  function q1PropertyLabel(params) {
    return { degree: '次數', leading: '首項係數',
      x2: '$x^2$ 的係數', x: '$x$ 的係數', constant: '常數項' }[q1Property(params)];
  }
  function q1PropertyQuestionText(params) {
    var property = q1Property(params);
    if (property === 'degree') return '寫出 $P(x)$ 的次數。';
    if (property === 'leading') return '寫出 $P(x)$ 的首項係數。';
    if (property === 'x2') return '寫出 $P(x)$ 中 $x^2$ 的係數。';
    if (property === 'x') return '寫出 $P(x)$ 中 $x$ 的係數。';
    return '寫出 $P(x)$ 的常數項。';
  }
  function q1PropertySignature(params) {
    return q1Property(params) + '|' + q1PropertyValue(params);
  }
  function q2DividendCoefficients(params) {
    var quotient = q2QuotientCoefficients(params), divisor = q2DivisorCoefficients(params);
    var product = multiplyPolynomials(divisor, quotient), degree = product.length - 1;
    product[degree] += params.q2.remainder;
    return product;
  }
  function q2DivisorCoefficients(params) {
    var q = params.q2;
    if (q.type === 'linear-2x') return [2, q.divisorConstant];
    if (q.type === 'quadratic') return [1, q.divisorB, q.divisorC];
    return [1, -q.divisorConstant];
  }
  function q2QuotientCoefficients(params) {
    var q = params.q2;
    if (q.type === 'quadratic') return [q.quotient.a, q.quotient.b];
    return [q.quotient.a, q.quotient.b, q.quotient.c];
  }
  function q2Quotient(params) {
    return polynomial(q2QuotientCoefficients(params));
  }
  function q2DivisorText(params) {
    var q = params.q2;
    if (q.type === 'linear-2x') return polynomial([2, q.divisorConstant]);
    if (q.type === 'quadratic') return polynomial([1, q.divisorB, q.divisorC]);
    return linearDivisor(q.divisorConstant);
  }
  function q2RemainderPoint(params) {
    var q = params.q2;
    if (q.type === 'linear-2x') return -q.divisorConstant / 2;
    if (q.type === 'quadratic') return null;
    return q.divisorConstant;
  }
  function polynomialCoefficientCells(coefficients, includeZeroTerms) {
    var hasNonzero = false;
    var cells = coefficients.map(function (coefficient, index) {
      var power = coefficients.length - index - 1;
      var variable = power === 0 ? '' : power === 1 ? 'x' : 'x^{' + power + '}';
      if (coefficient === 0) {
        return includeZeroTerms ? (index === 0 ? '' : '+') + '0' + variable : '';
      }
      var magnitude = Math.abs(coefficient);
      var termText = (magnitude === 1 && variable ? '' : String(magnitude)) + variable;
      var sign = includeZeroTerms ? (index === 0 ? (coefficient < 0 ? '−' : '') : (coefficient < 0 ? '−' : '+')) :
        (hasNonzero ? (coefficient < 0 ? '−' : '+') : (coefficient < 0 ? '−' : ''));
      hasNonzero = true;
      return sign + termText;
    });
    if (!hasNonzero && !includeZeroTerms && cells.length) cells[cells.length - 1] = '0';
    return cells;
  }
  function padPolynomialCoefficients(coefficients, length) {
    var result = coefficients.slice();
    while (result.length < length) result.unshift(0);
    return result;
  }
  function q2LongDivisionMath(params) {
    var divisor = q2DivisorCoefficients(params), dividend = q2DividendCoefficients(params),
      working = dividend.slice(), quotientDegree = dividend.length - divisor.length,
      quotient = new Array(quotientDegree + 1).fill(0), operations = [], rowBreak = '\\\\',
      horizontalRule = '\\hline', columnCount = dividend.length,
      alignment = new Array(columnCount + 1).join('r');
    while (working.length >= divisor.length && working.some(function (value) { return Math.abs(value) > 1e-9; })) {
      while (working.length > 1 && Math.abs(working[0]) < 1e-9) working.shift();
      if (working.length < divisor.length) break;
      var power = working.length - divisor.length, factor = working[0] / divisor[0];
      quotient[quotientDegree - power] = factor;
      var monomial = new Array(power + 1).fill(0);
      monomial[0] = factor;
      var product = multiplyPolynomials(divisor, monomial);
      while (product.length < working.length) product.push(0);
      var remainder = working.map(function (value, index) { return value - (product[index] || 0); });
      operations.push({
        product: padPolynomialCoefficients(product, dividend.length),
        remainder: padPolynomialCoefficients(remainder, dividend.length)
      });
      working = remainder;
    }
    var math = '\\displaystyle\\begin{array}{r|' + alignment + '}&' +
      polynomialCoefficientCells(padPolynomialCoefficients(quotient, columnCount), false).join('&') +
      rowBreak + horizontalRule + ' ' + q2DivisorText(params) + '&' +
      polynomialCoefficientCells(dividend, true).join('&');
    operations.forEach(function (operation) {
      var subtraction = operation.product.map(function (coefficient) { return -coefficient; });
      math += rowBreak + '&' + polynomialCoefficientCells(subtraction, false).join('&') +
        rowBreak + horizontalRule + '&' + polynomialCoefficientCells(operation.remainder, false).join('&');
    });
    return math + '\\end{array}';
  }
  function q2CheckText(params) {
    var root = q2RemainderPoint(params), dividend = q2DividendCoefficients(params);
    if (root === null) {
      var remainderText = params.q2.remainder < 0 ? '−' + Math.abs(params.q2.remainder) :
        '+' + params.q2.remainder;
      return '*Check: $P(x)=(' + q2DivisorText(params) + ')(' + q2Quotient(params) +
        ')' + remainderText + '$';
    }
    var rootText = rationalText(root), expression = substitutionExpression(
      polynomialSubstitutionTerms(dividend), root);
    return '*Check: $P(' + rootText + ')=' + expression + '=' +
      rationalText(params.q2.remainder) + '$';
  }
  function q2LongDivisionSteps(params) {
    return [
      markingStep('2', '2'),
      markingStep('2', '$' + q2LongDivisionMath(params) + '$', '(1M)', 'long division'),
      markingStep('2', q2CheckText(params), '', '', { check: true }),
      markingStep('2', '　　　商式 ＝ $' + q2Quotient(params) + '$ //', '(1A)'),
      markingStep('2', '　　　餘式 ＝ $' + params.q2.remainder + '$ //', '(1A)')
    ];
  }
  function q3SyntheticDivisionCheck(params) {
    var coefficients = params.q3.coefficients, root = q3Root(params), bottom = [signedInteger(coefficients[0])],
      products = [], carry = coefficients[0];
    for (var index = 1; index < coefficients.length; index += 1) {
      var product = carry * root;
      products.push(rationalText(product));
      carry = coefficients[index] + product;
      bottom.push(rationalText(carry));
    }
    var productCells = [''].concat(products);
    return '*Check: $\\displaystyle\\begin{array}{r|' + new Array(coefficients.length + 1).join('r') + '}' +
      rationalText(root) + '&' + coefficients.map(function (value) { return signedInteger(value); }).join('&') +
      '\\\\&' + productCells.join('&') + '\\\\\\hline&' + bottom.join('&') +
      '\\end{array}$';
  }
  function q3Root(params) {
    if (params.q3.type === 'linear-2x-minus') return 0.5;
    if (params.q3.type === 'linear-2x-plus') return -0.5;
    if (params.q3.type === 'linear-x-minus') return params.q3.c;
    return -params.q3.c;
  }
  function q3DivisorText(params) {
    if (params.q3.type === 'linear-2x-minus') return '2x-1';
    if (params.q3.type === 'linear-2x-plus') return '2x+1';
    return linearDivisor(q3Root(params));
  }
  function q3Remainder(params) {
    var x = q3Root(params), coefficients = params.q3.coefficients;
    return coefficients.reduce(function (value, coefficient) { return value * x + coefficient; }, 0);
  }
  function q3RemainderText(params) {
    var value = q3Remainder(params);
    var denominator = params.q3.type && params.q3.type.indexOf('linear-2x-') === 0 ?
      Math.pow(2, params.q3.coefficients.length - 1) : 1;
    return Number.isInteger(value) ? String(value) : fraction(Math.round(value * denominator), denominator);
  }
  function q4K(params) { return params.q4.k; }
  function q4Root(params) { return params.q4.type ? params.q4.root : params.q4.c; }
  function q4Remainder(params) { return params.q4.remainder; }
  function q4RemainderText(params) {
    var value = q4Remainder(params);
    return Number.isInteger(value) ? String(value) : fraction(Math.round(value * 8), 8);
  }
  function q4DivisorText(params) {
    return params.q4.divisorType === '2x-1' ? '2x-1' : linearDivisor(q4Root(params));
  }
  function q4ExpressionTerms(params, withK) {
    var q = params.q4;
    if (!q.type) return [
      { coefficient: q.a, power: 3 }, { coefficient: 'k', power: 2 },
      { coefficient: q.b, power: 1 }, { coefficient: q.d, power: 0 }
    ];
    if (q.type === 'leading-coefficient') return [
      { coefficient: 'k', power: 3 }, { coefficient: q.a, power: 2 },
      { coefficient: q.b, power: 1 }, { coefficient: q.d, power: 0 }
    ];
    if (q.type === 'constant-coefficient') return [
      { coefficient: q.a, power: 3 }, { coefficient: q.b, power: 2 },
      { coefficient: q.linear, power: 1 }, { coefficient: 'k', power: 0 }
    ];
    return [
      { coefficient: q.a, power: 3 }, { coefficient: 'k', power: 2 },
      { coefficient: q.b, power: 1 }, { coefficient: q.d, power: 0 }
    ];
  }
  function q4Evaluate(params, x, includeK) {
    var terms = q4ExpressionTerms(params), total = 0;
    terms.forEach(function (item) {
      var coefficient = item.coefficient === 'k' ? (includeK ? params.q4.k : 0) : item.coefficient;
      total += coefficient * Math.pow(x, item.power);
    });
    return total;
  }
  function q4SubstitutedExpression(params, terms) {
    var root = q4Root(params), rootText = rationalText(root);
    var argument = '(' + rootText + ')';
    return terms.map(function (item, index) {
      var coefficient = item.coefficient, negative = typeof coefficient === 'number' && coefficient < 0;
      var magnitude = typeof coefficient === 'number' ? Math.abs(coefficient) : coefficient;
      var factor = item.power === 0 ? '' : argument + (item.power === 1 ? '' : '^{' + item.power + '}');
      var sign = index === 0 ? (negative ? '-' : '') : (negative ? '-' : '+');
      return sign + (item.power > 0 && String(magnitude) === '1' ? '' : magnitude) + factor;
    }).join('');
  }
  function q4GeneratedEquation(params) {
    var terms = q4ExpressionTerms(params), left = q4SubstitutedExpression(params, terms);
    if (params.q4.type === 'equal-remainders') {
      var rootText = rationalText(q4Root(params));
      return '$f(' + rootText + ')=g(' + rootText + ')$。';
    }
    return '$P(' + rationalText(q4Root(params)) + ')=' + left + '=' + q4RemainderText(params) + '$。';
  }
  function q4SimplifiedEquation(params) {
    var q = params.q4, root = q4Root(params), terms = q4ExpressionTerms(params), coefficient = 0, constant = 0;
    terms.forEach(function (item) {
      var value = Math.pow(root, item.power);
      if (item.coefficient === 'k') coefficient += value;
      else constant += item.coefficient * value;
    });
    var right = q.type === 'equal-remainders' ? q.g.reduce(function (value, item) {
      return value * root + item;
    }, 0) : q.remainder;
    function numberText(value) {
      return Number.isInteger(value) ? String(value) : fraction(Math.round(value * 8), 8);
    }
    function kTermText(value) {
      var magnitude = numberText(Math.abs(value));
      return (value < 0 ? '-' : '') + (Math.abs(value) === 1 ? '' : magnitude) + 'k';
    }
    var kTerm = kTermText(coefficient), constantText = numberText(Math.abs(constant));
    var left;
    if (q.type === 'constant-coefficient') {
      left = constant === 0 ? '' : (constant < 0 ? '-' : '') + constantText;
      if (coefficient !== 0) left += (left && coefficient > 0 ? '+' : coefficient < 0 ? '-' : '') +
        kTermText(Math.abs(coefficient));
    } else {
      left = kTerm;
      if (constant !== 0) left += (constant < 0 ? '-' : '+') + constantText;
    }
    if (constant === 0) {
      left += (right < 0 ? '+' : '-') + numberText(Math.abs(right));
      right = 0;
    }
    return '$' + left + '=' + numberText(right) + '$。';
  }
  function q5Coefficients(params) {
    if (params.q5.type) return params.q5.factors.reduce(function (coefficients, factor) {
      return multiplyPolynomials(coefficients, factor);
    }, [1]);
    var p = params.q5.p, q = params.q5.q, r = params.q5.r;
    return [1, q + r - p, q * r - p * (q + r), -p * q * r];
  }
  function q5HiddenPower(params) { return params.q5.type ? params.q5.hiddenPower : 2; }
  function q5K(params) { return q5Coefficients(params)[3 - q5HiddenPower(params)]; }
  function q5FactorText(params) {
    if (params.q5.type) return params.q5.factors.map(function (factor) {
      return '(' + polynomial(factor) + ')';
    }).join('');
    return '(x-' + params.q5.p + ')(x+' + params.q5.q + ')(x+' + params.q5.r + ')';
  }
  function q5KnownFactorText(params) {
    if (!params.q5.type) return 'x-' + params.q5.p;
    return polynomial(params.q5.factors[0]);
  }
  function q5Root(params) {
    if (!params.q5.type) return params.q5.p;
    return -params.q5.factors[0][1] / params.q5.factors[0][0];
  }
  function q5SubstitutionProof(params) {
    var root = q5Root(params), rootText = root === 0.5 ? '\\frac12' : root === -0.5 ? '-\\frac12' : signedInteger(root);
    var coefficients = q5Coefficients(params), hiddenIndex = 3 - q5HiddenPower(params);
    var knownValue = coefficients.reduce(function (sum, coefficient, index) {
      return sum + (index === hiddenIndex ? 0 : coefficient * Math.pow(root, 3 - index));
    }, 0);
    var kCoefficient = Math.pow(root, q5HiddenPower(params));
    var constantText = Number.isInteger(Math.abs(knownValue)) ? String(Math.abs(knownValue)) : fraction(Math.round(Math.abs(knownValue) * 8), 8);
    var coefficientTextValue = Number.isInteger(Math.abs(kCoefficient)) ? String(Math.abs(kCoefficient)) : fraction(Math.round(Math.abs(kCoefficient) * 8), 8);
    var kTerm = (Math.abs(kCoefficient) === 1 ? '' : coefficientTextValue) + 'k';
    return { rootText: rootText, equation: kTerm + (knownValue < 0 ? '-' : '+') + constantText + '=0' };
  }
  function q5ExpressionWithK(params) {
    var coefficients = q5Coefficients(params), power = q5HiddenPower(params);
    return coefficients.map(function (coefficient, index) {
      var currentPower = coefficients.length - index - 1;
      if (currentPower === power) return power === 0 ? '+k' : '+kx' + (power === 1 ? '' : '^{' + power + '}');
      return term(coefficient, currentPower);
    }).filter(Boolean).map(function (part, index) {
      return index === 0 && part.charAt(0) === '+' ? part.slice(1) : part;
    }).join('');
  }
  function q6Remainder(params) {
    var a = params.q6;
    if (a.type) {
      var remainderCondition = (a.conditions || []).filter(function (condition) { return condition.kind === 'remainder'; })[0];
      return remainderCondition ? remainderCondition.value : 0;
    }
    var x = -a.divisorShift;
    return a.leading * x * x * x + a.a * x * x + a.b * x + a.constant;
  }
  function q6Coefficients(params) { return [params.q6.leading, params.q6.a, params.q6.b, params.q6.constant]; }
  function q6PolynomialText(params) { return polynomial(q6Coefficients(params)); }
  function q6SymbolicPolynomialText(params) {
    var q = params.q6, leading = q.leading === 1 ? '' : String(q.leading);
    return leading + 'x^{3}+ax^{2}+bx' + term(q.constant, 0);
  }
  function q6Conditions(params) {
    if (params.q6.type) return params.q6.conditions;
    return [{ kind: 'factor', root: params.q6.root },
      { kind: 'remainder', root: -params.q6.divisorShift, value: q6Remainder(params) }];
  }
  function q6ConditionTarget(condition) {
    return condition.kind === 'factor' ? 0 : condition.value;
  }
  function q6ConditionCriterion(condition) {
    return q6ConditionTarget(condition) === 0 ? '因式定理' : '餘式定理';
  }
  function q6EquationAt(params, condition) {
    var x = condition.root, q = params.q6;
    var lhs = linearCombinationText([
      { coefficient: x * x, variable: 'a' }, { coefficient: x, variable: 'b' }
    ]);
    var rhs = q6ConditionTarget(condition) - q.leading * x * x * x - q.constant;
    return { x: x, lhs: lhs + '=' + signedInteger(rhs), rhs: rhs };
  }
  function q6UniqueDeterminant(params) {
    var conditions = q6Conditions(params).slice(0, 2);
    if (!conditions || conditions.length < 2) return 0;
    var x = conditions[0].root, y = conditions[1].root;
    return x * x * y - y * y * x;
  }
  function q6VariantSteps(params) {
    var conditions = q6Conditions(params);
    if (params.q6.type === 'quadratic-factor') {
      var quadratic = conditions[0].coefficients;
      var quotientConstant = params.q6.constant / quadratic[2];
      var quotientLeading = params.q6.leading / quadratic[0];
      var quotient = term(quotientLeading, 1).replace(/^\+/, '') + '+c';
      var constantTermEquation = (quadratic[2] === -1 ? '−c' : quadratic[2] === 1 ? 'c' :
        signedInteger(quadratic[2]) + 'c') + '=' + signedInteger(params.q6.constant);
      var leading = params.q6.leading, constant = params.q6.constant;
      var x2Constant = quadratic[0] * quotientConstant + quadratic[1] * quotientLeading;
      var xConstant = quadratic[1] * quotientConstant + quadratic[2] * quotientLeading;
      var x2CoefficientWorking = 'a=(' + signedInteger(quadratic[0]) + ')(' +
        signedInteger(quotientConstant) + ')+(' + signedInteger(quadratic[1]) + ')(' +
        signedInteger(quotientLeading) + ')=' + signedInteger(x2Constant);
      var xCoefficientWorking = 'b=(' + signedInteger(quadratic[1]) + ')(' +
        signedInteger(quotientConstant) + ')+(' + signedInteger(quadratic[2]) + ')(' +
        signedInteger(quotientLeading) + ')=' + signedInteger(xConstant);
      return [
        markingStep('6', '6　因式定理：$g(x)=(' + polynomial(quadratic) + ')(' + quotient + ')$。', '(1M)', '因式定理'),
        markingStep('6', '　　　比較常數項：$' + constantTermEquation + '$，$c=' +
          signedInteger(quotientConstant) + '$。'),
        markingStep('6', '　　　展開並比較係數：$g(x)=' + polynomial([leading, x2Constant, xConstant, constant]) +
          '$。', '(1M)', 'compare coefficients'),
        markingStep('6', '　　　比較 $x^2$ 係數：$' + x2CoefficientWorking + '$ //', '(1A)'),
        markingStep('6', '　　　比較 $x$ 係數：$' + xCoefficientWorking + '$ //', '(1A)')
      ];
    }
    var equations = conditions.slice(0, 2).map(function (condition) {
      var terms = [{ coefficient: params.q6.leading, power: 3 }, { coefficient: 'a', power: 2 },
        { coefficient: 'b', power: 1 }, { coefficient: params.q6.constant, power: 0 }];
      return { condition: condition, target: q6ConditionTarget(condition),
        equation: substitutionEquation('g', terms, condition.root), solved: q6EquationAt(params, condition) };
    });
    var first = equations[0], second = equations[1], x1 = first.solved.x, x2 = second.solved.x,
      multiplier1 = Math.abs(x2), multiplier2 = Math.abs(x1), eliminationLabel, combinedA, combinedRhs;
    if (x1 * x2 < 0) {
      eliminationLabel = (multiplier1 === 1 ? '①' : '①×' + multiplier1) + ' + ' +
        (multiplier2 === 1 ? '②' : '②×' + multiplier2);
      combinedA = multiplier1 * x1 * x1 + multiplier2 * x2 * x2;
      combinedRhs = multiplier1 * first.solved.rhs + multiplier2 * second.solved.rhs;
    } else if (multiplier1 * x1 * x1 - multiplier2 * x2 * x2 > 0) {
      eliminationLabel = (multiplier1 === 1 ? '①' : '①×' + multiplier1) + ' − ' +
        (multiplier2 === 1 ? '②' : '②×' + multiplier2);
      combinedA = multiplier1 * x1 * x1 - multiplier2 * x2 * x2;
      combinedRhs = multiplier1 * first.solved.rhs - multiplier2 * second.solved.rhs;
    } else {
      eliminationLabel = (multiplier2 === 1 ? '②' : '②×' + multiplier2) + ' − ' +
        (multiplier1 === 1 ? '①' : '①×' + multiplier1);
      combinedA = multiplier2 * x2 * x2 - multiplier1 * x1 * x1;
      combinedRhs = multiplier2 * second.solved.rhs - multiplier1 * first.solved.rhs;
    }
    var valueA = combinedRhs / combinedA,
      valueB = (second.solved.rhs - x2 * x2 * valueA) / x2,
      combinedEquation = linearCombinationText([{ coefficient: combinedA, variable: 'a' }]) +
        '=' + signedInteger(combinedRhs),
      bSubstitution = linearCombinationText([
        { coefficient: x2 * x2, variable: '(' + signedInteger(valueA) + ')' },
        { coefficient: x2, variable: 'b' }
      ]) + '=' + signedInteger(second.solved.rhs);
    function q6SubstitutionLine(equation) {
      var condition = equation.condition, rootText = rationalText(condition.root);
      var terms = [{ coefficient: params.q6.leading, power: 3 }, { coefficient: 'a', power: 2 },
        { coefficient: 'b', power: 1 }, { coefficient: params.q6.constant, power: 0 }];
      return 'g(' + rootText + ')=' + substitutionExpression(terms, condition.root) + '=' + signedInteger(equation.target);
    }
    return [
      markingStep('6', '6　$' + q6SubstitutionLine(first) + '$',
        '(1M)', q6ConditionCriterion(first.condition)),
      markingStep('6', '　　　$' + first.solved.lhs + '$　……①'),
      markingStep('6', '　　　$' + q6SubstitutionLine(second) + '$',
        '(1M)', q6ConditionCriterion(second.condition)),
      markingStep('6', '　　　$' + second.solved.lhs + '$　……②'),
      markingStep('6', '　　　' + eliminationLabel + '：$' + combinedEquation + '$'),
      markingStep('6', '　　　$a=' + rationalText(valueA) + '$ //', '(1A)'),
      markingStep('6', '　　　代入②：$' + bSubstitution + '$'),
      markingStep('6', '　　　$b=' + rationalText(valueB) + '$ //', '(1A)')
    ];
  }
  function q7Discriminant(params) { return params.q7.n * params.q7.n - 4 * params.q7.m * params.q7.k; }
  function integerSqrt(value) { var root = Math.floor(Math.sqrt(value)); return root * root === value ? root : -1; }
  function q7DifferenceSquared(params) {
    var d = integerSqrt(q7Discriminant(params));
    return fraction(params.q7.n * d, params.q7.m * params.q7.m);
  }
  function q7Formula(params) {
    var q = params.q7;
    if (q.typeA) {
      var constant = fraction(q.n * q.n, q.m * q.m);
      var coefficient = fraction(q.typeA === 'sum-squares' ? 2 : 4, q.m);
      return constant + '-' + (coefficient === '1' ? '' : coefficient) + 'k';
    }
    if (q.typeA === 'sum-squares') return '\\frac{' + (q.n * q.n) + '-' + (2 * q.m) + 'k}{' + q.m * q.m + '}';
    return '\\frac{' + (q.n * q.n) + '-' + (4 * q.m) + 'k}{' + q.m * q.m + '}';
  }
  function q7SumSquares(params) {
    var q = params.q7;
    return fraction(q.n * q.n - 2 * q.m * q.k, q.m * q.m);
  }
  function q7BiiType(params) { return params.q7.typeBii || 'intersects-minimum'; }
  function q7BiiAnswer(params) {
    var q = params.q7, quotient = q7Discriminant(params) / (4 * q.m);
    if (!q.typeBii) return 1;
    if (q.typeBii === 'intersects-minimum') return 1;
    if (q.typeBii === 'no-intersection-minimum') return Math.floor(quotient) + 1;
    if (q.typeBii === 'intersects-maximum') return Math.floor(quotient);
    if (q.typeBii === 'no-intersection-maximum') return Math.ceil(-quotient) - 1;
    if (q.typeBii === 'tangent-negative') return -quotient;
    return quotient;
  }
  function q7BiiSign(params) {
    return ['no-intersection-maximum', 'tangent-negative', 'intersects-minimum'].indexOf(q7BiiType(params)) >= 0 ? '-' : '+';
  }
  function answersFor(params) {
    return {
      q1a: q1Sorted(params), q1b: params.q1.property ? q1PropertySignature(params) : '3|' + q1X2(params),
      q2a: q2Quotient(params), q2b: String(params.q2.remainder),
      q3: q3RemainderText(params), q4: String(q4K(params)),
      q5a: String(q5K(params)), q5b: q5FactorText(params),
      q6: params.q6.a + '|' + params.q6.b,
      q7a: q7Formula(params),
      q7bi: String(params.q7.k), q7bii: String(q7BiiAnswer(params))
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
  function randomQ1(version, previous, type) {
    var rng = rngFor(ID + '|V' + version + '|q1');
    for (var attempt = 0; attempt < 1000; attempt += 1) {
      var degree = type === 'quartic-four-terms' || type === 'quartic-five-terms' ? 4 : 3;
      var termCount = type === 'quartic-five-terms' ? 5 : 4;
      var coefficients = new Array(degree + 1).fill(0);
      coefficients[0] = nonzero(rng, -9, 9);
      shuffled(rng, degree).map(function (index) { return index + 1; }).slice(0, termCount - 1).forEach(function (index) {
        coefficients[index] = nonzero(rng, -9, 9);
      });
      var property = ['degree', 'leading', 'x2', 'x', 'constant'][(version - 2) % 5];
      var candidate = { q1: { coefficients: coefficients, order: shuffled(rng, degree + 1), property: property } };
      if (noRepeat('q1a', q1Sorted(candidate), previous) &&
          noRepeat('q1b', q1PropertySignature(candidate), previous)) return candidate.q1;
    }
    throw new Error('Could not generate a unique Q1 for V' + version + '.');
  }
  function randomQ2(version, previous, type) {
    var rng = rngFor(ID + '|V' + version + '|q2');
    for (var attempt = 0; attempt < 5000; attempt += 1) {
      var q2;
      if (type === 'linear-2x') {
        q2 = { type: type, divisorConstant: rng(0, 1) === 0 ? -1 : 1, quotient: {
          a: 2 * nonzero(rng, -2, 2), b: rng(-5, 5), c: rng(-5, 5)
        }, remainder: nonzero(rng, -9, 9) };
      } else if (type === 'quadratic') {
        q2 = { type: type, divisorB: rng(-3, 3), divisorC: nonzero(rng, -4, 4),
          quotient: { a: nonzero(rng, -5, 5), b: rng(-5, 5) }, remainder: nonzero(rng, -9, 9) };
      } else {
        q2 = { type: 'linear-x', divisorConstant: nonzero(rng, -3, 3), quotient: {
          a: nonzero(rng, -5, 5), b: rng(-5, 5), c: rng(-5, 5)
        }, remainder: nonzero(rng, -9, 9) };
      }
      var candidate = { q2: q2 };
      if (noRepeat('q2a', q2Quotient(candidate), previous) &&
          noRepeat('q2b', String(candidate.q2.remainder), previous)) return candidate.q2;
    }
    throw new Error('Could not generate a unique Q2 for V' + version + '.');
  }
  function randomQ3(version, previous, type) {
    var rng = rngFor(ID + '|V' + version + '|q3');
    for (var attempt = 0; attempt < 5000; attempt += 1) {
      var divisorConstant = type === 'linear-x-minus' || type === 'linear-x-plus' ? nonzero(rng, -3, 3) : 0;
      var degree = version % 2 === 0 ? 3 : 4;
      var coefficients = [nonzero(rng, -9, 9)];
      while (coefficients.length <= degree) coefficients.push(rng(-9, 9));
      var candidate = { q3: { type: type, c: divisorConstant, divisorConstant: divisorConstant,
        coefficients: coefficients } };
      var remainder = q3Remainder(candidate);
      if (Math.abs(remainder) <= 60 && noRepeat('q3', q3RemainderText(candidate), previous)) return candidate.q3;
    }
    throw new Error('Could not generate a unique Q3 for V' + version + '.');
  }
  function randomQ4(version, previous, type) {
    var rng = rngFor(ID + '|V' + version + '|q4');
    for (var attempt = 0; attempt < 5000; attempt += 1) {
      var k = nonzero(rng, -6, 6), root = type === 'constant-coefficient' ? 0.5 : nonzero(rng, -3, 3);
      var a = nonzero(rng, -6, 6), b = nonzero(rng, -6, 6), d = nonzero(rng, -6, 6);
      var q4;
      if (type === 'constant-coefficient') {
        var linear = nonzero(rng, -6, 6), remConstant = a * root * root * root + b * root * root + linear * root + k;
        q4 = { type: type, root: root, divisorType: '2x-1', a: a, b: b, linear: linear,
          d: d, k: k, remainder: remConstant };
      } else if (type === 'leading-coefficient') {
        var remLeading = k * root * root * root + a * root * root + b * root + d;
        q4 = { type: type, root: root, a: a, b: b, d: d, k: k, remainder: remLeading };
      } else if (type === 'equal-remainders') {
        var g = [nonzero(rng, -5, 5), rng(-5, 5), rng(-5, 5), nonzero(rng, -5, 5)];
        var candidateK = (g[0] * Math.pow(root, 3) + g[1] * root * root + g[2] * root + g[3] -
          a * Math.pow(root, 3) - b * root - d) / (root * root);
        if (!Number.isInteger(candidateK) || candidateK === 0 || Math.abs(candidateK) > 6) continue;
        k = candidateK;
        q4 = { type: type, root: root, a: a, b: b, d: d, k: k, g: g,
          remainder: g[0] * Math.pow(root, 3) + g[1] * root * root + g[2] * root + g[3] };
      } else {
        var remX2 = a * root * root * root + k * root * root + b * root + d;
        q4 = { type: type, root: root, a: a, b: b, d: d, k: k, remainder: remX2 };
      }
      var candidate = { q4: q4 };
      if (noRepeat('q4', String(k), previous)) return candidate.q4;
    }
    throw new Error('Could not generate a unique Q4 for V' + version + '.');
  }
  function randomQ5(version, previous, type) {
    var candidates = [];
    for (var p = 1; p <= 5; p += 1) {
      for (var q = 1; q <= 5; q += 1) {
        for (var r = 1; r <= 5; r += 1) {
          if (q === r) continue;
          var factors = type === 'factor-x-plus' ? [[1, p], [1, -q], [1, -r]] :
            type === 'factor-2x-minus-one' ? [[2, -1], [1, -q], [1, -r]] :
              [[1, -p], [1, q], [1, r]];
          var hiddenPower = type === 'hidden-x-coefficient' ? 1 : type === 'hidden-constant' ? 0 : 2;
          candidates.push({ q5: { type: type, p: p, q: q, r: r, factors: factors, hiddenPower: hiddenPower } });
        }
      }
    }
    return selectCandidate(version, 'q5', candidates, previous, function (candidate) {
      return [{ key: 'q5a', value: String(q5K(candidate)) },
        { key: 'q5b', value: q5FactorText(candidate) }];
    }).q5;
  }
  function randomQ6(version, previous, type) {
    var rng = rngFor(ID + '|V' + version + '|q6');
    for (var attempt = 0; attempt < 12000; attempt += 1) {
      var leading = rng(1, 2), a, b, constant, conditions, q6;
      if (type === 'two-factors') {
        var roots = [nonzero(rng, -2, 2), nonzero(rng, -2, 2), nonzero(rng, -2, 2)];
        if (roots[0] === roots[1]) continue;
        var factorCoefficients = [leading, -leading * (roots[0] + roots[1] + roots[2]),
          leading * (roots[0] * roots[1] + roots[0] * roots[2] + roots[1] * roots[2]),
          -leading * roots[0] * roots[1] * roots[2]];
        a = factorCoefficients[1]; b = factorCoefficients[2]; constant = factorCoefficients[3];
        conditions = [{ kind: 'factor', root: roots[0] }, { kind: 'factor', root: roots[1] }];
      } else if (type === 'two-remainders') {
        var x1 = nonzero(rng, -3, 3), x2 = nonzero(rng, -3, 3);
        if (x1 === x2) continue;
        a = rng(-6, 6); b = rng(-6, 6); constant = 6;
        conditions = [x1, x2].map(function (x) { return { kind: 'remainder', root: x,
          value: leading * x * x * x + a * x * x + b * x + constant }; });
      } else if (type === 'quadratic-factor') {
        var u = rng(-2, 2), v = nonzero(rng, -2, 2), quotientRoot = nonzero(rng, -2, 2);
        a = leading * (u - quotientRoot); b = leading * (v - u * quotientRoot);
        constant = -leading * v * quotientRoot;
        conditions = [{ kind: 'quadratic-factor', coefficients: [1, u, v] }];
      } else {
        var root = nonzero(rng, -3, 3), remainderRoot = nonzero(rng, -3, 3);
        if (root === remainderRoot) continue;
        a = rng(-6, 6); b = rng(-6, 6);
        constant = -leading * root * root * root - a * root * root - b * root;
        conditions = [{ kind: 'factor', root: root }, { kind: 'remainder', root: remainderRoot,
          value: leading * remainderRoot * remainderRoot * remainderRoot + a * remainderRoot * remainderRoot +
            b * remainderRoot + constant }];
      }
      if (Math.abs(a) > 6 || Math.abs(b) > 6) continue;
      q6 = { type: type, leading: leading, a: a, b: b, constant: constant, conditions: conditions };
      if (type === 'factor-and-remainder') {
        q6.root = conditions[0].root;
        q6.divisorShift = -conditions[1].root;
      }
      var candidate = { q6: q6 };
      if (noRepeat('q6', a + '|' + b, previous)) return candidate.q6;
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
  function randomQ7(version, previous, typeA, typeBi, typeBii) {
    var candidates = Q7_POOL.map(function (candidate) {
      return { q7: Object.assign({}, candidate.q7, { typeA: typeA, typeBi: typeBi, typeBii: typeBii }) };
    }).filter(function (candidate) {
      var q = candidate.q7, d = q7Discriminant(candidate), denominator = 4 * q.m;
      if (typeBii === 'intersects-maximum' && Math.floor(d / denominator) < 1) return false;
      if (['tangent', 'tangent-positive', 'tangent-negative'].indexOf(typeBii) >= 0 &&
          (d <= 0 || d % denominator !== 0)) return false;
      return true;
    });
    return selectCandidate(version, 'q7', candidates, previous, function (candidate) {
      return [{ key: 'q7a', value: q7Formula(candidate) },
        { key: 'q7bi', value: String(candidate.q7.k) },
        { key: 'q7bii', value: String(q7BiiAnswer(candidate)) }];
    }).q7;
  }
  function generatedParams(version, previous) {
    var q1Types = ['cubic-four-terms', 'quartic-four-terms', 'quartic-five-terms'];
    var q2Types = ['linear-x', 'linear-2x', 'quadratic'];
    var q3Types = ['linear-x-minus', 'linear-x-plus', 'linear-2x-minus', 'linear-2x-plus'];
    var q4Types = ['x2-coefficient', 'leading-coefficient', 'constant-coefficient', 'equal-remainders'];
    var q5Types = ['factor-x-minus', 'factor-x-plus', 'factor-2x-minus-one', 'hidden-x-coefficient', 'hidden-constant'];
    var q6Types = ['factor-and-remainder', 'two-factors', 'two-remainders', 'quadratic-factor'];
    var q7Types = ['difference-squared', 'sum-squares'];
    var q1Type = q1Types[(version - 2) % q1Types.length];
    var q2Type = q2Types[(version - 2) % q2Types.length];
    var q3Type = q3Types[(version - 2) % q3Types.length];
    var q4Type = q4Types[(version - 2) % q4Types.length];
    var q5Type = q5Types[(version - 2) % q5Types.length];
    var q6Type = q6Types[(version - 2) % q6Types.length];
    var q7Type = q7Types[(version - 2) % q7Types.length];
    var q7BiType = ((version - 2) % 4 === 0 ? 'alpha-difference' :
      (version - 2) % 4 === 2 ? 'difference-of-squares' : 'sum-squares');
    var q7BiiType = ['no-intersection-minimum', 'no-intersection-maximum', 'intersects-maximum',
      'tangent-negative', 'tangent-positive'][(version - 2) % 5];
    var q1 = randomQ1(version, previous, q1Type);
    var q2 = randomQ2(version, previous, q2Type);
    return {
      q1: q1, q2: q2,
      q3: randomQ3(version, previous, q3Type), q4: randomQ4(version, previous, q4Type),
      q5: randomQ5(version, previous, q5Type), q6: randomQ6(version, previous, q6Type),
      q7: randomQ7(version, previous, q7Type, q7BiType, q7BiiType),
      variationTypes: { q1: q1Type, q1b: q1.property, q2: q2Type, q3: q3Type,
        q4: q4Type, q5: q5Type, q6: q6Type, q7a: q7Type,
        q7bi: q7BiType, q7bii: q7BiiType }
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
    if (params.q2.type) return '用長除法，求 $' + polynomial(q2DividendCoefficients(params)) + '$ 除以 $' +
      q2DivisorText(params) + '$ 的商式及餘式。';
    var c = params.q2.divisorConstant;
    var divisor = c > 0 ? 'x-' + c : 'x+' + Math.abs(c);
    return '用長除法，求 $' + polynomial(q2DividendCoefficients(params)) + '$ 除以 $' + divisor + '$ 的商式及餘式。';
  }
  function q3Question(params) {
    if (params.q3.type) return '求多項式 $' + polynomial(params.q3.coefficients) + '$ 除以 $' +
      q3DivisorText(params) + '$ 的餘式。';
    var c = params.q3.c, divisor = linearDivisor(-c);
    return '求 $' + polynomial(params.q3.coefficients) + '$ 除以 $' + divisor + '$ 的餘式。';
  }
  function q4Question(params) {
    if (params.q4.type) {
      var q = params.q4, terms = q4ExpressionTerms(params);
      var expression = terms.map(function (item) {
        if (item.coefficient === 'k') return item.power === 0 ? '+k' : '+kx' + (item.power === 1 ? '' : '^{' + item.power + '}');
        return term(item.coefficient, item.power);
      }).join('').replace(/^\+/, '');
      if (q.type === 'equal-remainders') {
        var gText = polynomial(q.g);
        return '多項式 $f(x)=' + expression + '$ 及 $g(x)=' + gText + '$ 除以 $' +
          q4DivisorText(params) + '$ 的餘式相同，求 $k$。';
      }
      return '已知 $' + expression + '$ 除以 $' + q4DivisorText(params) + '$ 的餘式為 $' +
        q4RemainderText(params) + '$，求 $k$。';
    }
    var q = params.q4, divisor = linearDivisor(q.c);
    var expression = term(q.a, 3).replace(/^\+/, '') + '+kx^{2}' + term(q.b, 1) + term(q.d, 0);
    return '已知 $' + expression + '$ 除以 $' + divisor +
      '$ 的餘式為 $' + q.remainder + '$，求 $k$ 的值。';
  }
  function q5Question(params) {
    if (params.q5.type) return '已知 $' + q5KnownFactorText(params) + '$ 是 $f(x)=' +
      q5ExpressionWithK(params) + '$ 的因式，其中 $k$ 為常數。求 $k$ 的值。';
    var coefficients = q5Coefficients(params);
    return '已知 $x-' + params.q5.p + '$ 是 $f(x)=x^{3}+kx^{2}' +
      term(coefficients[2], 1) + term(coefficients[3], 0) +
      '$ 的因式，其中 $k$ 為常數。求 $k$ 的值。';
  }
  function q6Question(params) {
    if (params.q6.type) {
      var q = params.q6, poly = q6SymbolicPolynomialText(params), conditions = q6Conditions(params);
      if (q.type === 'two-factors') return '設 $g(x)=' + poly + '$，若 $' + linearDivisor(conditions[0].root) +
        '$ 及 $' + linearDivisor(conditions[1].root) + '$ 均為 $g(x)$ 的因式，求 $a$ 及 $b$。';
      if (q.type === 'two-remainders') return '設 $g(x)=' + poly + '$。$g(x)$ 除以 $' +
        linearDivisor(conditions[0].root) + '$ 及 $' + linearDivisor(conditions[1].root) +
        '$ 的餘式分別為 $' + conditions[0].value + '$ 及 $' + conditions[1].value + '$，求 $a$ 及 $b$。';
      if (q.type === 'quadratic-factor') return '設 $g(x)=' + poly + '$，且二次式 $' +
        polynomial(conditions[0].coefficients) + '$ 是 $g(x)$ 的因式，求 $a$ 及 $b$。';
      return '設 $g(x)=' + poly + '$。若 $' + linearDivisor(conditions[0].root) +
        '$ 是因式，且 $g(x)$ 除以 $' + linearDivisor(conditions[1].root) +
        '$ 的餘式為 $' + conditions[1].value + '$，求 $a$ 及 $b$。';
    }
    var q = params.q6, leading = q.leading === 1 ? '' : String(q.leading);
    var polynomialText = leading + 'x^{3}+ax^{2}+bx+6';
    var remainderDivisor = linearDivisor(-q.divisorShift);
    var factor = linearDivisor(q.root);
    return '已知 $g(x)=' + polynomialText + '$，其中 $a$ 及 $b$ 為常數。若 $' + factor +
      '$ 是 $g(x)$ 的因式，且 $g(x)$ 除以 $' + remainderDivisor + '$ 的餘式為 $' +
      q6Remainder(params) + '$，求 $a$ 及 $b$ 的值。';
  }
  function q7BiTarget(params) {
    var q = params.q7, delta = integerSqrt(q7Discriminant(params)), type = q.typeBi || 'difference-of-squares';
    if (type === 'alpha-difference') return fraction(delta, q.m);
    if (type === 'difference-of-squares') return q7DifferenceSquared(params);
    return q7SumSquares(params);
  }
  function q7DifferenceSquaredFromA(params) {
    var q = params.q7;
    if (q.typeA !== 'sum-squares') return q7Formula(params);
    return '2\\left(' + q7Formula(params) + '\\right)-\\left(' + fraction(q.n, q.m) + '\\right)^2';
  }
  function q7BiiPolynomial(params) {
    var q = params.q7, sign = q7BiiSign(params) === '-' ? '−' : '+';
    if (q.typeA) return q.m + 'x^2-' + q.n + 'x+k' + sign + 'a';
    return q.m + 'x^2-' + q.n + 'x' + term(q.k, 0) + sign + 'a';
  }
  function q7BiiConditionText(params) {
    var type = q7BiiType(params);
    if (type === 'no-intersection-minimum') return '圖像與 $x$ 軸不相交，求最小正整數 $a$。';
    if (type === 'no-intersection-maximum') return '圖像與 $x$ 軸不相交，求最大整數 $a$。';
    if (type === 'intersects-maximum') return '圖像與 $x$ 軸相交，求最大正整數 $a$。';
    if (type === 'tangent-negative') return '圖像與 $x$ 軸相切，求整數 $a$。';
    if (type === 'tangent-positive') return '圖像與 $x$ 軸相切，求整數 $a$。';
    return '圖像與 $x$ 軸相交，求 $a$。';
  }
  function q7Question(params) {
    var q = params.q7;
    if (q.typeA) {
      var partA = q.typeA === 'sum-squares' ? '\\alpha^2+\\beta^2' : '(\\alpha-\\beta)^2';
      var partBi = q.typeBi === 'alpha-difference' ? '$\\alpha-\\beta=' + q7BiTarget(params) + '$' :
        q.typeBi === 'difference-of-squares' ? '$\\alpha-\\beta>0$ 及 $\\alpha^2-\\beta^2=' + q7BiTarget(params) + '$' :
          '$\\alpha^2+\\beta^2=' + q7BiTarget(params) + '$';
      return {
        a: '設 $\\alpha$ 及 $\\beta$ 為 $' + q.m + 'x^2-' + q.n + 'x+k=0$ 的根，以 $k$ 表示 $' + partA + '$。',
        b: '假設 ' + partBi + '，',
        bi: '求 $k$ 的值。',
        bii: q7BiiQuestionText(params)
      };
    }
    return {
      a: '已知 $\\alpha$ 及 $\\beta$ 為 $' + q.m + 'x^{2}-' + q.n + 'x+k=0$ 的根，其中 $k$ 為實常數。以 $k$ 表 $({\\alpha}-\\beta)^2$。',
      b: '假設 $\\alpha-\\beta>0$ 及 $\\alpha^2-\\beta^2=' + q7DifferenceSquared(params) + '$。',
      bi: '求 $k$ 的值。',
      bii: '求最小正整數 $a$，使得 $y=' + q.m + 'x^2-' + q.n + 'x+k-a$ 的圖像與 $x$ 軸相交。'
    };
  }
  function q7BiiQuestionText(params) {
    var type = q7BiiType(params), quantity = type === 'no-intersection-minimum' ? '最小正整數' :
      type === 'no-intersection-maximum' ? '最大整數' : type === 'intersects-maximum' ? '最大正整數' : '整數';
    var condition = type.indexOf('no-intersection') === 0 ? '與 $x$ 軸不相交' :
      type.indexOf('tangent-') === 0 ? '與 $x$ 軸相切' : '與 $x$ 軸相交';
    return '求' + quantity + ' $a$，使得 $y=' + q7BiiPolynomial(params) + '$ 的圖像' + condition + '。';
  }
  function q7VariantSteps(params) {
    var q = params.q7, sum = fraction(q.n, q.m), steps = [];
    var aExpression = q.typeA === 'sum-squares' ? '\\alpha^2+\\beta^2' : '(\\alpha-\\beta)^2';
    var aIdentity = q.typeA === 'sum-squares' ?
      '(\\alpha+\\beta)^2-2\\alpha\\beta' : '(\\alpha+\\beta)^2-4\\alpha\\beta';
    var aCriterion = q.typeA === 'sum-squares' ?
      'α²+β²=(α+β)²−2αβ' : '(α−β)²=(α+β)²−4αβ';
    steps.push(markingStep('7', '7(a)　$\\alpha+\\beta=' + sum + '$，$\\alpha\\beta=\\frac{k}{' +
      q.m + '}$。', '(1M)', '根與係數關係'));
    steps.push(markingStep('7', '　　　$' + aExpression + '=' + aIdentity + '$。',
      '(1M)', aCriterion));
    var q7RootCoefficient = q.typeA === 'sum-squares' ? 2 : 4;
    steps.push(markingStep('7', '　　　$' + aExpression + '=\\left(\\frac{' + q.n + '}{' + q.m +
      '}\\right)^2-\\frac{' + q7RootCoefficient + 'k}{' + q.m + '}=' + q7Formula(params) + '$ //', '(1A)'));

    var bi = q.typeBi || 'difference-of-squares', target = q7BiTarget(params), sumTarget = fraction(q.n, q.m),
      differenceSquared = q7DifferenceSquaredFromA(params), givenText = bi === 'alpha-difference' ?
        '$\\alpha-\\beta=' + target + '$' : bi === 'difference-of-squares' ?
          '$\\alpha-\\beta>0$，$\\alpha^2-\\beta^2=' + target + '$' :
            '$\\alpha^2+\\beta^2=' + target + '$', equationTarget;
    steps.push(markingStep('7', '7(b)(i)　' + givenText));
    if (bi === 'difference-of-squares') {
      var discriminantRoot = integerSqrt(q7Discriminant(params));
      var difference = fraction(discriminantRoot, q.m);
      steps.push(markingStep('7', '　　　$\\alpha^2-\\beta^2=(\\alpha+\\beta)(\\alpha-\\beta)$'));
      steps.push(markingStep('7', '　　　$\\alpha-\\beta=\\frac{' + target + '}{' + sumTarget +
        '}=' + difference + '$'));
      equationTarget = '\\left(' + difference + '\\right)^2';
    } else if (bi === 'alpha-difference') {
      var alphaDifferenceRoot = integerSqrt(q7Discriminant(params));
      var alphaDifference = fraction(alphaDifferenceRoot, q.m);
      steps.push(markingStep('7', '　　　$\\alpha^2-\\beta^2=(\\alpha+\\beta)(\\alpha-\\beta)=' +
        sumTarget + '\\times' + alphaDifference + '$'));
      equationTarget = '\\left(' + alphaDifference + '\\right)^2';
    } else {
      equationTarget = '2\\left(' + target + '\\right)-\\left(' + sumTarget + '\\right)^2';
      steps.push(markingStep('7', '　　　$(\\alpha-\\beta)^2=2(\\alpha^2+\\beta^2)-(\\alpha+\\beta)^2=' +
        equationTarget + '$'));
    }
    steps.push(markingStep('7', '　　　$(\\alpha-\\beta)^2=' + differenceSquared + '$', '(1M)', '(a) result'));
    steps.push(markingStep('7', '　　　$' + differenceSquared + '=' + equationTarget + '$'));
    steps.push(markingStep('7', '　　　$\\therefore\\ k=' + q.k + '$ //', '(1A)'));

    var typeBii = q7BiiType(params), d0 = q7Discriminant(params),
      denominator = 4 * q.m, sign = q7BiiSign(params),
      condition = typeBii.indexOf('no-intersection') === 0 ? '<0' :
        typeBii.indexOf('intersects-') === 0 ? '\\geq0' : '=0',
      expandedSign = sign === '-' ? '+' : '−',
      deltaLine = '$=(-' + q.n + ')^2-4(' + q.m + ')(' + q.k +
        (sign === '-' ? '-a' : '+a') + ')=' + signedInteger(d0) + expandedSign +
        denominator + 'a' + condition + '$',
      threshold = fraction(d0, denominator), solvedCondition;
    if (typeBii === 'no-intersection-minimum') solvedCondition = '$a>' + threshold + '$';
    else if (typeBii === 'no-intersection-maximum') solvedCondition = '$a<-' + threshold + '$';
    else if (typeBii === 'intersects-maximum') solvedCondition = '$a\\leq' + threshold + '$';
    else if (typeBii === 'tangent-negative') solvedCondition = '$a=-' + threshold + '$';
    else if (typeBii === 'tangent-positive') solvedCondition = '$a=' + threshold + '$';
    else solvedCondition = '$a\\geq -' + threshold + '$';
    steps.push(markingStep('7', '7(b)(ii)　$\\Delta=b^2-4ac$'));
    var criterion = condition === '<0' ? 'Δ<0' : condition === '=0' ? 'Δ=0' : 'Δ≥0';
    steps.push(markingStep('7', '　　　' + deltaLine, '(1M)', criterion));
    steps.push(markingStep('7', '　　　' + solvedCondition));
    var answerLabel = typeBii === 'no-intersection-minimum' || typeBii === 'intersects-minimum' ? '最小正整數' :
      typeBii === 'no-intersection-maximum' ? '最大整數' :
        typeBii === 'intersects-maximum' ? '最大正整數' : '整數';
    steps.push(markingStep('7', '　　　$\\therefore\\ ' + answerLabel + '\\ a=' +
      q7BiiAnswer(params) + '$ //', '(1A)'));
    return steps;
  }
  function questionTextBase(params) {
    var q1 = params.q1;
    return {
      q1a: '設多項式 $P(x)=' + q1Input(params) + '$。把 $P(x)$ 按 $x$ 的降冪排列。',
      q1b: '寫出 $P(x)$ 的次數及 $x^2$ 的係數。',
      q2: q2Question(params), q3: q3Question(params), q4: q4Question(params),
      q5: q5Question(params), q6: q6Question(params), q7: q7Question(params).a,
      q7b: q7Question(params).b, q7bi: q7Question(params).bi, q7bii: q7Question(params).bii
    };
  }
  function questionText(params) {
    var result = questionTextBase(params);
    if (params.q1.property) result.q1b = q1PropertyQuestionText(params);
    return result;
  }
  function answers(params) {
    return {
      q1a: q1Sorted(params), q1b: params.q1.property ? q1PropertySignature(params) : '3|' + q1X2(params),
      q2a: q2Quotient(params), q2b: String(params.q2.remainder),
      q3: q3RemainderText(params), q4: String(q4K(params)),
      q5a: String(q5K(params)), q5b: q5FactorText(params),
      q6: params.q6.a + '|' + params.q6.b, q7a: q7Formula(params),
      q7bi: String(params.q7.k), q7bii: String(q7BiiAnswer(params))
    };
  }
  function markingStep(question, text, mark, criterion, options) {
    var code = String(mark || '').match(/\((\d+)(M|A)\)/);
    var markLabel = code ? '— ' + code[1] + code[2] + (code[2] === 'M' && criterion ? ': ' + criterion : '') : '';
    var step = { question: String(question), text: text, mark: mark || '', markLabel: markLabel };
    if (options && options.check) step.check = true;
    if (options && options.note) step.note = true;
    return step;
  }
  function answerSteps(params) {
    var q1 = params.q1, q2 = params.q2, q3 = params.q3, q4 = params.q4,
      q5 = params.q5, q6 = params.q6, q7 = params.q7, steps = [];
    steps.push(markingStep('1', '1(a)　$P(x)=' + q1Sorted(params) + '$ //', '(1A)'));
    if (q1.property) {
      steps.push(markingStep('1', '1(b)　' + q1PropertyLabel(params) + ' ＝ ' + q1PropertyValue(params) + ' //', '(1A)'));
    } else {
      steps.push(markingStep('1', '1(b)　次數 ＝ ' + q1Degree(params) + ' //'));
      steps.push(markingStep('1', '　　　$x^2$ 的係數 ＝ $' + q1X2(params) + '$ //', '(1A)'));
    }

    steps = steps.concat(q2LongDivisionSteps(params));

    var q3RootValue = q3Root(params), q3RootText = rationalText(q3RootValue);
    var q3Expression = substitutionExpression(polynomialSubstitutionTerms(q3.coefficients), q3RootValue);
    steps.push(markingStep('3', '3　$P(' + q3RootText + ')=' + q3Expression + '$', '(1M)', '餘式定理'));
    steps.push(markingStep('3', '　　　餘式 ＝ $' + q3RemainderText(params) + '$ //', '(1A)'));
    steps.push(markingStep('3', q3SyntheticDivisionCheck(params), '', '', { check: true }));

    var q4First = q4.type ? q4GeneratedEquation(params) :
      '$P(' + q4.c + ')=' + substitutionExpression(q4ExpressionTerms(params), q4.c) + '=' + q4.remainder + '$';
    steps.push(markingStep('4', '4　' + q4First.replace(/[。.]$/, ''), '(1M)', '餘式定理'));
    steps.push(markingStep('4', '　　　' + q4SimplifiedEquation(params).replace(/[。.]$/, ''), '(1M)', '化簡方程'));
    steps.push(markingStep('4', '　　　$k=' + signedInteger(q4.k) + '$ //', '(1A)'));

    var q5Proof = q5SubstitutionProof(params);
    steps.push(markingStep('5', '5(a)　$f(' + q5Proof.rootText + ')=' + q5Proof.equation + '$', '(1M)', '因式定理'));
    steps.push(markingStep('5', '　　　$k=' + signedInteger(q5K(params)) + '$ //', '(1A)'));
    var q5FactorList = q5.type ? q5.factors : [[1, -q5.p], [1, q5.q], [1, q5.r]];
    var q5KnownFactor = polynomial(q5FactorList[0]), q5Quotient = q5FactorList.slice(1).reduce(function (result, factor) {
      return multiplyPolynomials(result, factor);
    }, [1]);
    steps.push(markingStep('5', '5(b)　$f(x)=(' + q5KnownFactor + ')(' + polynomial(q5Quotient) + ')$', '(1M)', '已知因式'));
    steps.push(markingStep('5', '　　　$f(x)=' + q5FactorText(params) + '$ //', '(1A)'));

    steps = steps.concat(q6VariantSteps(params));

    steps = steps.concat(q7VariantSteps(params));
    return steps;
  }
  function paperPages(params, questions) {
    function blankCmForMarks(marks) {
      return Number(marks) > 0 ? Math.round(Number(marks) * 14) / 10 : 0;
    }
    function q(number, label, key, marks, lines) {
      var block = { kind: 'question', number: String(number), subquestionLabel: label || undefined,
        text: questions[key], marks: marks, answerLineCount: lines || 2,
        blankCm: blankCmForMarks(marks) };
      if (String(number) === '7' && label) block.blankCmGroup = '7' + label;
      return block;
    }
    function sub(label, text, marks, lines) {
      return { kind: 'subquestion', label: label, alignWithQuestion: true,
        text: text, marks: marks, answerLineCount: lines || 2,
        blankCm: blankCmForMarks(marks) };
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
      return items.map(function (step) {
        var block = { kind: 'answerStep', text: step.text, mark: step.mark, markLabel: step.markLabel };
        if (step.check) block.check = true;
        if (step.note) block.note = true;
        return block;
      });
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
  function normalizeGeneratedMath(value) {
    if (typeof value === 'string') return value.replace(/\$([^$]*)\$/g, function (match, math) {
      return '$' + math.replace(/−/g, '-') + '$';
    });
    if (Array.isArray(value)) return value.map(normalizeGeneratedMath);
    if (value && typeof value === 'object') {
      var normalized = {};
      Object.keys(value).forEach(function (key) { normalized[key] = normalizeGeneratedMath(value[key]); });
      return normalized;
    }
    return value;
  }
  function validateParams(params, version) {
    var errors = [];
    var q1 = params.q1, q2 = params.q2, q3 = params.q3, q4 = params.q4;
    var q1TermCount = q1.coefficients.filter(function (coefficient) { return coefficient !== 0; }).length;
    var q1ValidGenerated = q1.property && [3, 4].indexOf(q1Degree(params)) >= 0 &&
      q1TermCount >= 4 && q1TermCount <= 5 &&
      ['degree', 'leading', 'x2', 'x', 'constant'].indexOf(q1.property) >= 0;
    if ((q1.property ? !q1ValidGenerated : q1.coefficients.length !== 4 || q1TermCount !== 4) ||
        q1.coefficients.some(function (coefficient, index) {
          return !Number.isInteger(coefficient) || coefficient < -9 || coefficient > 9 ||
            (index === 0 && coefficient === 0);
        }) || q1.order.slice().sort().join(',') !== q1.coefficients.map(function (_, index) { return index; }).join(',')) {
      errors.push('q1-coefficients-order');
    }
    var quotient = q2.quotient, dividend = q2DividendCoefficients(params), divisorCoefficients = q2DivisorCoefficients(params);
    if (!q2.type) {
      if (Math.abs(q2.divisorConstant) < 1 || Math.abs(q2.divisorConstant) > 3 ||
          !Number.isInteger(quotient.a) || quotient.a === 0 || Math.abs(quotient.a) > 5 ||
          Math.abs(quotient.b) > 5 || Math.abs(quotient.c) > 5 || q2.remainder === 0 || Math.abs(q2.remainder) > 9 ||
          dividend[0] !== quotient.a ||
          (dividend[0] * Math.pow(q2.divisorConstant, 3) + dividend[1] * Math.pow(q2.divisorConstant, 2) +
            dividend[2] * q2.divisorConstant + dividend[3]) !== q2.remainder) errors.push('q2-long-division');
    } else if (['linear-x', 'linear-2x', 'quadratic'].indexOf(q2.type) < 0 ||
        q2.remainder === 0 || Math.abs(q2.remainder) > 9 ||
        q2QuotientCoefficients(params).some(function (value) { return !Number.isInteger(value) || Math.abs(value) > 5; }) ||
        q2QuotientCoefficients(params)[0] === 0 ||
        divisorCoefficients.some(function (value) { return !Number.isInteger(value); }) ||
        q2DividendCoefficients(params).length !== 4) errors.push('q2-variant-long-division');
    var q3Denominator = params.q3.type && params.q3.type.indexOf('linear-2x-') === 0 ?
      Math.pow(2, params.q3.coefficients.length - 1) : 1;
    if (Math.abs(q3Remainder(params)) > 60 ||
        (params.q3.type ? (!Number.isInteger(q3Remainder(params) * q3Denominator) || params.q3.coefficients.length !==
          (version % 2 === 0 ? 4 : 5)) : !Number.isInteger(q3Remainder(params)))) errors.push('q3-remainder');
    var q4Unique = q4.type ? Math.abs(q4Evaluate(params, q4.root, true) - q4.remainder) < 1e-9 :
      q4.c * q4.c !== 0 && q4.a * Math.pow(q4.c, 3) + q4.k * q4.c * q4.c +
        q4.b * q4.c + q4.d === q4.remainder;
    if (q4.type === 'equal-remainders') {
      var gValue = q4.g[0] * Math.pow(q4.root, 3) + q4.g[1] * q4.root * q4.root + q4.g[2] * q4.root + q4.g[3];
      q4Unique = q4Unique && Math.abs(gValue - q4.remainder) < 1e-9 && Number.isInteger(q4.k);
    }
    if (!q4Unique || !Number.isInteger(q4.k) || q4.k === 0 || Math.abs(q4.k) > 6) errors.push('q4-unique-k');
    if (params.q5.p < 1 || params.q5.p > 5 || params.q5.q < 1 || params.q5.q > 5 ||
        params.q5.r < 1 || params.q5.r > 5 || params.q5.q === params.q5.r ||
        (params.q5.type && q5Coefficients(params).length !== 4)) errors.push('q5-factors');
    var q6 = params.q6;
    if (!q6.type) {
      var det = -q6.root * q6.divisorShift * (q6.root + q6.divisorShift);
      if ([1, 2].indexOf(q6.leading) < 0 || Math.abs(q6.a) > 6 || Math.abs(q6.b) > 6 ||
          q6.constant !== 6 || det === 0 || q6.leading * Math.pow(q6.root, 3) + q6.a * q6.root * q6.root +
          q6.b * q6.root + q6.constant !== 0 || q6Remainder(params) !==
          q6.leading * Math.pow(-q6.divisorShift, 3) + q6.a * q6.divisorShift * q6.divisorShift -
            q6.b * q6.divisorShift + q6.constant) errors.push('q6-unique-solution');
    } else if ([1, 2].indexOf(q6.leading) < 0 || Math.abs(q6.a) > 6 || Math.abs(q6.b) > 6 ||
        !Number.isInteger(q6.a) || !Number.isInteger(q6.b)) {
      errors.push('q6-coefficient-range');
    } else if (q6.type === 'quadratic-factor') {
      var quadratic = q6.conditions[0].coefficients, quotient = [q6.leading, q6.constant / quadratic[2]];
      var divided = multiplyPolynomials(quadratic, quotient);
      if (!Number.isInteger(quotient[1]) || divided.join(',') !== q6Coefficients(params).join(',')) errors.push('q6-quadratic-factor');
    } else {
      if (q6UniqueDeterminant(params) === 0 || q6Conditions(params).length !== 2) errors.push('q6-nonunique-system');
      q6Conditions(params).forEach(function (condition) {
        var value = q6.leading * Math.pow(condition.root, 3) + q6.a * condition.root * condition.root +
          q6.b * condition.root + q6.constant;
        if (Math.abs(value - (condition.kind === 'factor' ? 0 : condition.value)) > 1e-9) errors.push('q6-condition');
      });
    }
    var q7 = params.q7, disc = q7Discriminant(params), root = integerSqrt(disc);
    if (q7.m < 2 || q7.m > 4 || q7.n < 5 || q7.n > 12 || root <= 0 || disc < 0 ||
        !Number.isFinite((q7.n + root) / (2 * q7.m)) ||
        !Number.isFinite((q7.n - root) / (2 * q7.m))) errors.push('q7-rational-roots');
    if (q7.typeA) {
      var biiAnswer = q7BiiAnswer(params), biiDiscriminant = disc + (q7BiiSign(params) === '-' ? 4 : -4) * q7.m * biiAnswer;
      if (['difference-squared', 'sum-squares'].indexOf(q7.typeA) < 0 ||
          ['alpha-difference', 'difference-of-squares', 'sum-squares'].indexOf(q7.typeBi) < 0 ||
          !Number.isInteger(biiAnswer) ||
          (['no-intersection-maximum', 'tangent-negative'].indexOf(q7BiiType(params)) < 0 && biiAnswer < 1) ||
          (q7BiiType(params) === 'no-intersection-minimum' && biiDiscriminant >= 0) ||
          (q7BiiType(params) === 'no-intersection-maximum' &&
            (biiDiscriminant >= 0 || biiDiscriminant + 4 * q7.m < 0)) ||
          (q7BiiType(params) === 'intersects-maximum' && (biiDiscriminant < 0 ||
            biiDiscriminant - 4 * q7.m >= 0)) ||
          (['tangent', 'tangent-positive', 'tangent-negative'].indexOf(q7BiiType(params)) >= 0 &&
            biiDiscriminant !== 0)) errors.push('q7-variant-conditions');
    }
    if (version > 1) {
      var previous = parametersFor(version - 1), currentAnswers = answers(params), previousAnswers = answers(previous);
      ['q1a', 'q1b', 'q2a', 'q2b', 'q3', 'q4', 'q5a', 'q5b', 'q6', 'q7a', 'q7bi', 'q7bii'].forEach(function (key) {
        if (currentAnswers[key] === previousAnswers[key]) errors.push(key + '-adjacent-repeat');
      });
      var orig = answers(ORIGINAL), fixed = answers(FIXED_V1);
      ['q1a', 'q1b', 'q2a', 'q2b', 'q3', 'q4', 'q5a', 'q5b', 'q6', 'q7a', 'q7bi', 'q7bii'].forEach(function (key) {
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
    var result = {
      id: ID, version: version, name: '4CD3 班測5 補測（多項式）', academicYear: '2026-2027',
      gradeLabel: '中四', subject: '數學', defaultClass: '4CD3', durationMinutes: 25,
      totalMarks: 25, marks: Object.assign({}, MARKS), marking: MARKING, params: params,
      questions: questions, answers: resultAnswers, answerSteps: steps,
      paperPages: pages, answerPages: answerPages(steps), pageCount: pages.length
    };
    return number === 1 ? result : normalizeGeneratedMath(result);
  }
  function verify(versionInput) {
    try {
      var number = parseVersion(versionInput), result = generate(number);
      var validation = validateParams(result.params, number), totals = markingTotals(result.answerSteps);
      var errors = validation.reasons.slice();
      if (result.totalMarks !== 25 || totals.M !== 12 || totals.A !== 13) errors.push('mark-total');
      if (result.paperPages.length !== 4 || result.answerPages.length !== 2) errors.push('page-count');
      if ((!result.params.q7.typeBii && result.answers.q7bii !== '1') ||
          (result.params.q7.typeBii && result.answers.q7bii !== String(q7BiiAnswer(result.params)))) {
        errors.push('q7-bii-answer');
      }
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
