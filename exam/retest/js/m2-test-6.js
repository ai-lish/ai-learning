(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.RetestM2Test6 = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var ID = 'm2-test-6';
  var PARTS = ['1a', '1b', '2a', '2b', '3a', '3b', '4a', '4b', '5a', '5b', '6'];
  var MARKS = Object.freeze({ '1a': 2, '1b': 2, '2a': 3, '2b': 3, '3a': 3, '3b': 3,
    '4a': 2, '4b': 2, '5a': 3, '5b': 2, '6': 5 });
  var MARKING = Object.freeze({
    '1a': { M: 1, A: 1 }, '1b': { M: 1, A: 1 }, '2a': { M: 2, A: 1 }, '2b': { M: 2, A: 1 },
    '3a': { M: 2, A: 1 }, '3b': { M: 2, A: 1 }, '4a': { M: 1, A: 1 }, '4b': { M: 1, A: 1 },
    '5a': { M: 2, A: 1 }, '5b': { M: 1, A: 1 }, '6': { M: 3, A: 2 }
  });
  var TOTAL_MARKS = 30;
  var PAPER_GROUPS = [['1a', '1b', '2a'], ['2b', '3a', '3b'], ['4a', '4b', '5a'], ['5b', '6']];
  var ANSWER_GROUPS = [['1', '2'], ['3'], ['4'], ['5', '6']];
  // The two-column reference box is about 1 cm shorter than a three-row box.
  // Distribute that saved page-one space across Q1(a), Q1(b), and Q2(a) using
  // the same answer-step and mark weights as the rest of the paper.
  var PAGE_SPACE_CM = [8.2, 7.4, 7.2, 7.2];
  var FORMULA_BOX = Object.freeze({
    title: 'FORMULAS FOR REFERENCE',
    leftFormulas: Object.freeze([
      '\\sin(A\\pm B)=\\sin A\\cos B\\pm\\cos A\\sin B',
      '\\cos(A\\pm B)=\\cos A\\cos B\\mp\\sin A\\sin B'
    ]),
    rightFormula: '\\tan(A\\pm B)=\\frac{\\tan A\\pm\\tan B}{1\\mp\\tan A\\tan B}'
  });
  var FIXED_V1 = Object.freeze({
    q1: { radius: 4, angleNumerator: 3, angleDenominator: 2 },
    q2: { rightSide: 8 },
    q3a: { numerator: 1, denominator: 12 }, q3b: { numerator: 1, denominator: 3 },
    q4: { m: 2, n: 1 }, q5b: { numerator: 1, denominator: 8 },
    q6: { root1: { n: 1, d: 2 }, root2: { n: 1, d: 1 } }
  });
  var Q3A_POOL = [
    { numerator: 5, denominator: 12 },
    { numerator: 7, denominator: 12 },
    { numerator: 11, denominator: 12 }
  ];
  var Q3B_POOL = [
    { numerator: 1, denominator: 4 }, { numerator: 1, denominator: 6 },
    { numerator: 2, denominator: 3 }, { numerator: 3, denominator: 4 },
    { numerator: 5, denominator: 6 }
  ];
  var Q5B_POOL = [
    { numerator: 1, denominator: 12 }, { numerator: 3, denominator: 8 }
  ];
  var Q1_POOL = [
    { radius: 3, angleNumerator: 3, angleDenominator: 5 },
    { radius: 6, angleNumerator: 5, angleDenominator: 6 },
    { radius: 7, angleNumerator: 6, angleDenominator: 7 },
    { radius: 8, angleNumerator: 3, angleDenominator: 4 },
    { radius: 3, angleNumerator: 1, angleDenominator: 2 },
    { radius: 4, angleNumerator: 1, angleDenominator: 3 },
    { radius: 5, angleNumerator: 1, angleDenominator: 4 },
    { radius: 9, angleNumerator: 1, angleDenominator: 5 },
    { radius: 10, angleNumerator: 2, angleDenominator: 5 }
  ];
  var Q6_POOL = [
    [{ n: -1, d: 1 }, { n: 1, d: 2 }],
    [{ n: 1, d: 1 }, { n: -1, d: 2 }],
    [{ n: -1, d: 1 }, { n: -1, d: 2 }]
  ];

  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function parseVersion(value) {
    var match = String(value == null ? '' : value).trim().match(/^V?([1-9][0-9]*)$/i);
    if (!match || !Number.isSafeInteger(Number(match[1]))) throw new Error('Version must be a positive integer such as V2.');
    return Number(match[1]);
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var r = a % b; a = b; b = r; } return a || 1; }
  function rational(n, d) {
    if (d < 0) { n = -n; d = -d; }
    var g = gcd(n, d); return { n: n / g, d: d / g };
  }
  function pairAdd(a, b) { return rational(a.n * b.d + b.n * a.d, a.d * b.d); }
  function pairMultiply(a, b) { return rational(a.n * b.n, a.d * b.d); }
  function pairScale(a, k) { return rational(a.n * k, a.d); }
  function pairNumber(a) { return a.n / a.d; }
  function pairText(a) { return fraction(a.n, a.d); }
  function angleText(numerator, denominator) {
    return numerator === 1 ? '\\frac{\\pi}{' + denominator + '}' : '\\frac{' + numerator + '\\pi}{' + denominator + '}';
  }
  function fraction(n, d) {
    if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) return String(n / d);
    if (d < 0) { n = -n; d = -d; }
    var g = gcd(n, d); n /= g; d /= g;
    var sign = n < 0 ? '−' : '';
    return d === 1 ? sign + Math.abs(n) : sign + '\\frac{' + Math.abs(n) + '}{' + d + '}';
  }
  function fmt(value) { return Number.isInteger(value) ? String(value) : String(Number(value.toFixed(8))); }
  function signed(value) { return value < 0 ? '−' + fmt(Math.abs(value)) : fmt(value); }
  function step(question, part, text, mark, criterion, check) {
    var item = { question: String(question), part: part, text: text, mark: mark ? '(' + mark + ')' : '',
      markLabel: mark ? '— ' + mark + (criterion ? ': ' + criterion : '') : '' };
    if (check) item.check = true;
    return item;
  }
  function answerTotals(steps) {
    return steps.reduce(function (totals, item) {
      var match = String(item.mark || '').match(/\((\d+)(M|A)\)/);
      if (match) totals[match[2]] += Number(match[1]);
      return totals;
    }, { M: 0, A: 0 });
  }
  function cycle(values, version) { return values[(version - 2) % values.length]; }
  function parametersFor(version) {
    if (version === 1) return clone(FIXED_V1);
    var i = version - 2;
    var triples = [[3, 2], [4, 1], [4, 3], [5, 2], [5, 3], [5, 4], [6, 1], [6, 5], [7, 2]];
    var q6 = cycle(Q6_POOL, version);
    var q1 = cycle(Q1_POOL, version);
    return {
      q1: clone(q1),
      q2: { rightSide: cycle([4, 8 / 3], version) },
      q3a: clone(cycle(Q3A_POOL, version)),
      q3b: clone(cycle(Q3B_POOL, version)),
      q4: { m: triples[i % triples.length][0], n: triples[i % triples.length][1] },
      q5b: clone(cycle(Q5B_POOL, version)),
      q6: { root1: clone(q6[0]), root2: clone(q6[1]) }
    };
  }
  function exactTan(numerator, denominator) {
    if (numerator === 1 && denominator === 12) return {
      answer: '2−\\sqrt{3}',
      lines: [
        { text: '\\tan(\\frac{\\pi}{12})=\\tan(\\frac{\\pi}{4}−\\frac{\\pi}{6})' },
        { text: '=\\frac{\\tan\\frac{\\pi}{4}−\\tan\\frac{\\pi}{6}}{1+\\tan\\frac{\\pi}{4}\\tan\\frac{\\pi}{6}}', mark: '1M', criterion: 'formula' },
        { text: '=\\frac{1−\\frac{1}{\\sqrt{3}}}{1+\\frac{1}{\\sqrt{3}}}', mark: '1M', criterion: 'exact values' },
        { text: '=\\frac{\\sqrt{3}−1}{\\sqrt{3}+1}=\\frac{(\\sqrt{3}−1)^2}{2}=2−\\sqrt{3}', mark: '1A' }
      ]
    };
    if (numerator === 5 && denominator === 12) return {
      answer: '2+\\sqrt{3}',
      lines: [
        { text: '\\tan(\\frac{5\\pi}{12})=\\tan(\\frac{\\pi}{4}+\\frac{\\pi}{6})' },
        { text: '=\\frac{\\tan\\frac{\\pi}{4}+\\tan\\frac{\\pi}{6}}{1−\\tan\\frac{\\pi}{4}\\tan\\frac{\\pi}{6}}', mark: '1M', criterion: 'formula' },
        { text: '=\\frac{1+\\frac{1}{\\sqrt{3}}}{1−\\frac{1}{\\sqrt{3}}}', mark: '1M', criterion: 'exact values' },
        { text: '=\\frac{\\sqrt{3}+1}{\\sqrt{3}−1}=\\frac{(\\sqrt{3}+1)^2}{2}=2+\\sqrt{3}', mark: '1A' }
      ]
    };
    if (numerator === 7 && denominator === 12) return {
      answer: '−2−\\sqrt{3}',
      lines: [
        { text: '\\tan(\\frac{7\\pi}{12})=\\tan(\\frac{\\pi}{3}+\\frac{\\pi}{4})' },
        { text: '=\\frac{\\tan\\frac{\\pi}{3}+\\tan\\frac{\\pi}{4}}{1−\\tan\\frac{\\pi}{3}\\tan\\frac{\\pi}{4}}', mark: '1M', criterion: 'formula' },
        { text: '=\\frac{\\sqrt{3}+1}{1−\\sqrt{3}}', mark: '1M', criterion: 'exact values' },
        { text: '=−\\frac{(\\sqrt{3}+1)^2}{2}=−2−\\sqrt{3}', mark: '1A' }
      ]
    };
    return {
      answer: '\\sqrt{3}−2',
      lines: [
        { text: '\\tan(\\frac{11\\pi}{12})=\\tan(\\frac{\\pi}{4}+\\frac{2\\pi}{3})' },
        { text: '=\\frac{\\tan\\frac{\\pi}{4}+\\tan\\frac{2\\pi}{3}}{1−\\tan\\frac{\\pi}{4}\\tan\\frac{2\\pi}{3}}', mark: '1M', criterion: 'formula' },
        { text: '=\\frac{1−\\sqrt{3}}{1+\\sqrt{3}}', mark: '1M', criterion: 'exact values' },
        { text: '=\\frac{(1−\\sqrt{3})^2}{1−3}=\\sqrt{3}−2', mark: '1A' }
      ]
    };
  }
  function exactTanFromDoubleAngle(numerator, denominator) {
    if (numerator === 1 && denominator === 8) return {
      doubleAngle: '\\frac{\\pi}{4}', answer: '\\sqrt{2}−1',
      simplification: '=\\frac{1−\\frac{\\sqrt{2}}{2}}{\\frac{\\sqrt{2}}{2}}=\\sqrt{2}−1'
    };
    if (numerator === 1 && denominator === 12) return {
      doubleAngle: '\\frac{\\pi}{6}', answer: '2−\\sqrt{3}',
      simplification: '=\\frac{1−\\frac{\\sqrt{3}}{2}}{\\frac{1}{2}}=2−\\sqrt{3}'
    };
    if (numerator === 3 && denominator === 8) return {
      doubleAngle: '\\frac{3\\pi}{4}', answer: '\\sqrt{2}+1',
      simplification: '=\\frac{1+\\frac{\\sqrt{2}}{2}}{\\frac{\\sqrt{2}}{2}}=\\sqrt{2}+1'
    };
    return {
      doubleAngle: '\\frac{5\\pi}{6}', answer: '2+\\sqrt{3}',
      simplification: '=\\frac{1+\\frac{\\sqrt{3}}{2}}{\\frac{1}{2}}=2+\\sqrt{3}'
    };
  }
  function q2RightText(value) { return value === 8 / 3 ? '\\frac{8}{3}' : String(value); }
  function q2Alpha(rightSide) {
    if (rightSide === 8) return '\\frac{\\pi}{3}';
    if (rightSide === 4) return '\\frac{\\pi}{4}';
    return '\\frac{\\pi}{6}';
  }
  function q2RootsText(rightSide) {
    if (rightSide === 8) return 'x=\\frac{\\pi}{3},\\frac{2\\pi}{3},\\frac{4\\pi}{3},\\frac{5\\pi}{3}';
    if (rightSide === 4) return 'x=\\frac{\\pi}{4},\\frac{3\\pi}{4},\\frac{5\\pi}{4},\\frac{7\\pi}{4}';
    return 'x=\\frac{\\pi}{6},\\frac{5\\pi}{6},\\frac{7\\pi}{6},\\frac{11\\pi}{6}';
  }
  function coefficientTerm(coefficient, body, first) {
    if (!coefficient) return '';
    var magnitude = Math.abs(coefficient), value = (body && magnitude === 1 ? '' : String(magnitude)) + body;
    if (first) return coefficient < 0 ? '−' + value : value;
    return coefficient < 0 ? '−' + value : '+' + value;
  }
  function signedMathTerms(terms) {
    var output = '';
    terms.forEach(function (term) {
      var piece = coefficientTerm(term[0], term[1], output.length === 0);
      if (piece) output += piece;
    });
    return output || '0';
  }
  function q3bCoefficient(params) {
    var n = params.numerator, d = params.denominator;
    if (n === 1 && d === 3) return '1';
    if (n === 1 && d === 4) return '\\sqrt{2}';
    if (n === 1 && d === 6) return '\\sqrt{3}';
    if (n === 2 && d === 3) return '−1';
    if (n === 3 && d === 4) return '−\\sqrt{2}';
    return '−\\sqrt{3}';
  }
  function q3bRhs(coefficient) {
    if (coefficient === '1') return '\\cos x';
    if (coefficient === '−1') return '−\\cos x';
    return coefficient + '\\cos x';
  }
  function hasBalancedParentheses(text) {
    var depth = 0;
    for (var i = 0; i < text.length; i += 1) {
      if (text.charAt(i) === '(') depth += 1;
      else if (text.charAt(i) === ')') {
        depth -= 1;
        if (depth < 0) return false;
      }
    }
    return depth === 0;
  }
  function q6RootsFor(params) {
    function roots(pair) {
      var value = pairNumber(pair);
      if (value === 1) return [{ text: '\\frac{\\pi}{2}', value: Math.PI / 2 }];
      if (value === -1) return [{ text: '\\frac{3\\pi}{2}', value: 3 * Math.PI / 2 }];
      if (value === 0.5) return [
        { text: '\\frac{\\pi}{6}', value: Math.PI / 6 },
        { text: '\\frac{5\\pi}{6}', value: 5 * Math.PI / 6 }
      ];
      if (value === -0.5) return [
        { text: '\\frac{7\\pi}{6}', value: 7 * Math.PI / 6 },
        { text: '\\frac{11\\pi}{6}', value: 11 * Math.PI / 6 }
      ];
      var alpha = '\\sin^{-1}(' + pairText(pair) + ')';
      return value > 0 ? [{ text: alpha, value: Math.asin(value) }, { text: '\\pi−' + alpha, value: Math.PI - Math.asin(value) }] :
        [{ text: '\\pi−' + alpha, value: Math.PI - Math.asin(value) }, { text: '2\\pi+' + alpha, value: 2 * Math.PI + Math.asin(value) }];
    }
    var first = roots(params.q6.root1), second = roots(params.q6.root2);
    return { groups: [first.map(function (item) { return item.text; }), second.map(function (item) { return item.text; })],
      sorted: first.concat(second).sort(function (a, b) { return a.value - b.value; }).map(function (item) { return item.text; }) };
  }
  function buildQuestions(p) {
    var radius = p.q1.radius, theta = rational(p.q1.angleNumerator, p.q1.angleDenominator);
    var area = pairScale(pairMultiply(pairMultiply(rational(radius, 1), rational(radius, 1)), theta), 1);
    area = rational(area.n, area.d * 2);
    var arc = pairMultiply(rational(radius, 1), theta);
    var perimeter = pairAdd(pairAdd(rational(2 * radius, 1), arc), rational(0, 1));
    var horizontal = p.q4.m * p.q4.m - p.q4.n * p.q4.n;
    var vertical = 2 * p.q4.m * p.q4.n;
    var hypotenuse = p.q4.m * p.q4.m + p.q4.n * p.q4.n;
    var root1 = rational(p.q6.root1.n, p.q6.root1.d), root2 = rational(p.q6.root2.n, p.q6.root2.d);
    var q6a = pairScale(pairAdd(root1, root2), 2);
    var q6c = pairAdd(rational(1, 1), pairScale(pairMultiply(root1, root2), 2));
    var q6constant = rational(q6c.n - q6c.d, q6c.d);
    var q3aAngle = angleText(p.q3a.numerator, p.q3a.denominator);
    var q3bAngle = angleText(p.q3b.numerator, p.q3b.denominator), q3bCoef = q3bCoefficient(p.q3b);
    var q5bAngle = angleText(p.q5b.numerator, p.q5b.denominator);
    var q6Coefficient = pairNumber(q6a), q6ConstantValue = pairNumber(q6c);
    return {
      q1: 'A sector of a circle has radius ' + radius + ' cm and area $' + pairText(area) + '\\,\\text{cm}^2$.',
      q1a: 'Find the angle of the sector in radians.', q1b: 'Find the perimeter of the sector.',
      q1Angle: theta, q1Area: area, q1ArcLength: arc, q1Perimeter: perimeter,
      q2aStem: 'Prove that', q2aIdentity: '\\frac{1}{1−\\sin x}+\\frac{1}{1+\\sin x}\\equiv2\\sec^2x',
      q2a: 'Prove that $\\frac{1}{1−\\sin x}+\\frac{1}{1+\\sin x}\\equiv2\\sec^2x$.',
      q2b: 'Hence solve $\\frac{1}{1−\\sin x}+\\frac{1}{1+\\sin x}=' + q2RightText(p.q2.rightSide) + '$ for $0\\le x<2\\pi$.',
      q2Roots: q2RootsText(p.q2.rightSide), q2Alpha: q2Alpha(p.q2.rightSide),
      q2CosSquared: p.q2.rightSide === 8 ? '\\frac{1}{4}' : p.q2.rightSide === 4 ? '\\frac{1}{2}' : '\\frac{3}{4}',
      q2CosValues: p.q2.rightSide === 8 ? '\\frac{1}{2}\\text{ or }−\\frac{1}{2}' :
        p.q2.rightSide === 4 ? '\\pm\\frac{1}{\\sqrt{2}}' : '\\pm\\frac{\\sqrt{3}}{2}',
      q2BasicCos: p.q2.rightSide === 8 ? '\\frac{1}{2}' : p.q2.rightSide === 4 ? '\\frac{\\sqrt{2}}{2}' : '\\frac{\\sqrt{3}}{2}',
      q3a: 'Find the exact value of $\\tan(' + q3aAngle + ')$.',
      q3aAnswer: exactTan(p.q3a.numerator, p.q3a.denominator).answer,
      q3bStem: 'Prove that',
      q3bIdentity: '\\cos(x+' + angleText(p.q3b.numerator, p.q3b.denominator) + ')+\\cos(x−' +
        q3bAngle + ')\\equiv' + q3bRhs(q3bCoef),
      q3b: 'Prove that $\\cos(x+' + angleText(p.q3b.numerator, p.q3b.denominator) + ')+\\cos(x−' +
        q3bAngle + ')\\equiv' + q3bRhs(q3bCoef) + '$.',
      q3bCoefficient: q3bCoef,
      q4Cos: rational(-horizontal, hypotenuse), q4Sin: rational(vertical, hypotenuse),
      q4Stem: 'Given that $\\cos\\theta=' + pairText(rational(-horizontal, hypotenuse)) + '$ and $\\frac{\\pi}{2}<\\theta<\\pi$, find, without using a calculator,',
      q4a: '$\\sin2\\theta$,', q4b: '$\\cos2\\theta$.',
      q4aAnswer: rational(-2 * horizontal * vertical, hypotenuse * hypotenuse),
      q4bAnswer: rational(horizontal * horizontal - vertical * vertical, hypotenuse * hypotenuse),
      q5aStem: 'Prove that', q5aIdentity: '\\frac{1−\\cos2x}{\\sin2x}\\equiv\\tan x',
      q5a: 'Prove that $\\frac{1−\\cos2x}{\\sin2x}\\equiv\\tan x$.',
      q5b: 'Hence find the exact value of $\\tan(' + q5bAngle + ')$.',
      q5bAnswer: exactTanFromDoubleAngle(p.q5b.numerator, p.q5b.denominator).answer,
      q5bDoubleAngle: exactTanFromDoubleAngle(p.q5b.numerator, p.q5b.denominator).doubleAngle,
      q6A: q6a, q6C: q6c, q6Constant: q6constant,
      q6: 'Solve $\\cos2x' + (q6Coefficient < 0 ? '−' : '+') +
        (Math.abs(q6Coefficient) === 1 ? '' : fmt(Math.abs(q6Coefficient))) + '\\sin x=' + signed(q6ConstantValue) +
        '$ for $0\\le x<2\\pi$.',
      q6RootGroups: q6RootsFor(p).groups, q6Roots: q6RootsFor(p).sorted
    };
  }
  function markingSteps(p, q) {
    var parts = [];
    function add(question, part, text, mark, criterion, check) { parts.push(step(question, part, text, mark, criterion, check)); }
    function sinRootFactor(pair) {
      var value = pairNumber(pair);
      if (value === 0.5) return '(2\\sin x−1)';
      if (value === -0.5) return '(2\\sin x+1)';
      if (value === 1) return '(\\sin x−1)';
      if (value === -1) return '(\\sin x+1)';
      throw new Error('Q6 root is outside the standard-angle pool.');
    }
    add('1', '1a', '1(a)　$\\frac{1}{2}(' + p.q1.radius + '^2)\\theta=' + pairText(q.q1Area) + '$', '1M', 'area formula');
    add('1', '1a', '$\\theta=' + pairText(q.q1Angle) + '$', '');
    add('1', '1a', '$\\therefore\\text{ the angle }=' + pairText(q.q1Angle) + '\\text{ rad}$ //', '1A');
    add('1', '1b', '1(b)　arc length $=\\frac{\\theta}{2\\pi}(2\\pi r)=' + p.q1.radius + '\\times' + pairText(q.q1Angle) + '=' + pairText(q.q1ArcLength) + '\\text{ cm}$', '1M', 'arc length');
    add('1', '1b', 'Perimeter $=' + p.q1.radius + '+' + p.q1.radius + '+' + pairText(q.q1ArcLength) + '$', '');
    add('1', '1b', '$=' + pairText(q.q1Perimeter) + '\\text{ cm}$ //', '1A');
    add('2', '2a', '2(a)　L.H.S. $=\\frac{(1+\\sin x)+(1−\\sin x)}{(1−\\sin x)(1+\\sin x)}$', '1M', 'combine');
    add('2', '2a', '$=\\frac{2}{1−\\sin^2x}=\\frac{2}{\\cos^2x}$', '1M', 'sin² x + cos² x = 1');
    add('2', '2a', '$=2\\sec^2x=\\text{R.H.S.}$', '');
    add('2', '2a', '$\\therefore\\frac{1}{1−\\sin x}+\\frac{1}{1+\\sin x}\\equiv2\\sec^2x$ //', '1A');
    add('2', '2b', '2(b)　$2\\sec^2x=' + q2RightText(p.q2.rightSide) + '$', '1M', 'use (a)');
    add('2', '2b', '$\\cos^2x=' + q.q2CosSquared + '$', '');
    add('2', '2b', '$\\cos x=' + q.q2CosValues + '$', '1M', 'solve for cosine');
    add('2', '2b', 'basic angle $\\alpha$: $\\cos\\alpha=' + q.q2BasicCos + '$, $\\alpha=' + q.q2Alpha + '$', '', '', true);
    add('2', '2b', '$' + q.q2Roots + '$ //', '1A');
    var tan3 = exactTan(p.q3a.numerator, p.q3a.denominator).lines;
    tan3.forEach(function (line, index) {
      add('3', '3a', (index === 0 ? '3(a)　$' : '$') + line.text + '$' +
        (line.mark === '1A' ? ' //' : ''), line.mark || '', line.criterion);
    });
    var alpha = angleText(p.q3b.numerator, p.q3b.denominator);
    var q3bCoef = q.q3bCoefficient;
    var q3bCosAlpha = p.q3b.numerator === 1 && p.q3b.denominator === 3 ? '\\frac{1}{2}' :
      p.q3b.numerator === 1 && p.q3b.denominator === 4 ? '\\frac{\\sqrt{2}}{2}' :
      p.q3b.numerator === 1 && p.q3b.denominator === 6 ? '\\frac{\\sqrt{3}}{2}' :
      p.q3b.numerator === 2 && p.q3b.denominator === 3 ? '−\\frac{1}{2}' :
      p.q3b.numerator === 3 && p.q3b.denominator === 4 ? '−\\frac{\\sqrt{2}}{2}' : '−\\frac{\\sqrt{3}}{2}';
    add('3', '3b', '3(b)　L.H.S. $=\\cos(x+' + alpha + ')+\\cos(x−' + alpha + ')$', '');
    add('3', '3b', '$=(\\cos x\\cos ' + alpha + '−\\sin x\\sin ' + alpha + ')+(\\cos x\\cos ' + alpha + '+\\sin x\\sin ' + alpha + ')$', '1M', 'compound angle formula');
    add('3', '3b', '$=2\\cos x\\cos(' + alpha + ')$', '1M', 'simplify');
    add('3', '3b', '$=2\\cos x(' + q3bCosAlpha + ')=' + q3bRhs(q3bCoef) + '=\\text{R.H.S.}$', '1A');
    add('4', '4a', '4(a)　$\\sin\\theta=' + pairText(q.q4Sin) + '$', '1M', 'find sin θ');
    add('4', '4a', '$\\sin2\\theta=2\\sin\\theta\\cos\\theta=2(' + pairText(q.q4Sin) + ')(' + pairText(q.q4Cos) + ')$', '');
    add('4', '4a', '$=' + pairText(q.q4aAnswer) + '$ //', '1A');
    add('4', '4b', '4(b)　$\\cos2\\theta=2\\cos^2\\theta−1$', '1M', 'formula');
    add('4', '4b', '$=2(' + pairText(pairMultiply(q.q4Cos, q.q4Cos)) + ')−1$', '');
    add('4', '4b', '$=' + pairText(q.q4bAnswer) + '$ //', '1A');
    add('5', '5a', '5(a)　L.H.S. $=\\frac{1−(1−2\\sin^2x)}{2\\sin x\\cos x}$', '1M', 'double angle formulae');
    add('5', '5a', '$=\\frac{2\\sin^2x}{2\\sin x\\cos x}=\\frac{\\sin x}{\\cos x}$', '1M', 'simplify');
    add('5', '5a', '$=\\tan x=\\text{R.H.S.}$', '');
    add('5', '5a', '$\\therefore\\frac{1−\\cos2x}{\\sin2x}\\equiv\\tan x$ //', '1A');
    var tan5 = exactTanFromDoubleAngle(p.q5b.numerator, p.q5b.denominator);
    var theta = angleText(p.q5b.numerator, p.q5b.denominator);
    var thetaLabel = p.q5b.denominator === 8 && p.q5b.numerator === 3 ? '3π/8' :
      p.q5b.numerator === 1 && p.q5b.denominator === 8 ? 'π/8' :
      p.q5b.numerator === 1 && p.q5b.denominator === 12 ? 'π/12' : '5π/12';
    add('5', '5b', '5(b)　$\\tan(' + theta + ')=\\frac{1−\\cos(' + tan5.doubleAngle + ')}{\\sin(' + tan5.doubleAngle + ')}$', '1M', 'put x = ' + thetaLabel);
    add('5', '5b', '$' + tan5.simplification + '$ //', '1A');
    var s1 = p.q6.root1, s2 = p.q6.root2;
    var q6A = pairNumber(q.q6A), q6C = pairNumber(q.q6C), q6Const = q6C - 1;
    add('6', '6', '6　$' + signedMathTerms([[1, ''], [-2, '\\sin^2 x'], [q6A, '\\sin x']]) + '=' + fmt(q6C) + '$', '1M', 'cos 2x = 1 − 2 sin² x');
    add('6', '6', '$' + signedMathTerms([[2, '\\sin^2 x'], [-q6A, '\\sin x'], [q6Const, '']]) + '=0$', '1M');
    add('6', '6', '$' + sinRootFactor(s1) + sinRootFactor(s2) + '=0$', '1M', 'factorise');
    add('6', '6', '$\\sin x=' + pairText(s1) + '\\Rightarrow x=' + q.q6RootGroups[0].join(',') + '$', '1A');
    add('6', '6', '$\\sin x=' + pairText(s2) + '\\Rightarrow x=' + q.q6RootGroups[1].join(',') + '$', '1A');
    add('6', '6', '$\\therefore x=' + q.q6Roots.join(',') + '$ //', '');
    return parts;
  }
  function weightsFor(steps) {
    var totalLines = steps.length, counts = Object.create(null);
    steps.forEach(function (item) { counts[item.part] = (counts[item.part] || 0) + 1; });
    var weights = {};
    PARTS.forEach(function (key) { weights[key] = (counts[key] || 0) / totalLines + MARKS[key] / TOTAL_MARKS; });
    return weights;
  }
  function paperPages(q, steps) {
    var weights = weightsFor(steps), allocations = {};
    PAPER_GROUPS.forEach(function (group, pageIndex) {
      var totalWeight = group.reduce(function (sum, part) { return sum + weights[part]; }, 0);
      group.forEach(function (part) {
        allocations[part] = { weight: weights[part], answerStepLines: steps.filter(function (item) { return item.part === part; }).length,
          blankCm: Math.round(PAGE_SPACE_CM[pageIndex] * weights[part] / totalWeight * 100) / 100 };
      });
    });
    function context(number, text) { return { kind: 'question', number: String(number), text: text, blankCm: 0 }; }
    function part(number, label, partId, text) {
      var allocation = allocations[partId];
      return { kind: 'subquestion', number: String(number), label: label, text: text,
        marks: MARKS[partId], examMarks: MARKS[partId], blankCm: allocation.blankCm, blankCmGroup: partId,
        answerLineCount: Math.max(3, Math.round(allocation.blankCm / 0.77)) };
    }
    function numberedPart(number, label, partId, text, options) {
      options = options || {};
      var allocation = allocations[partId];
      var block = { kind: 'question', number: String(number), subquestionLabel: label || '',
        text: text, marks: MARKS[partId], examMarks: MARKS[partId],
        blankCm: allocation.blankCm, blankCmGroup: partId,
        answerLineCount: Math.max(3, Math.round(allocation.blankCm / 0.77)),
        independentAnswerUnit: true };
      if (options.displayNumber === false) block.displayNumber = false;
      if (options.followupMath) block.followupMath = options.followupMath;
      if (options.pageBreakBefore) block.pageBreakBefore = true;
      return block;
    }
    var formulaBox = { kind: 'formulaBox', title: FORMULA_BOX.title,
      leftFormulas: FORMULA_BOX.leftFormulas.slice(), rightFormula: FORMULA_BOX.rightFormula,
      widthMm: 134, leftColumnMm: 76, rightColumnMm: 58 };
    return { allocations: allocations, pages: [
      { withStudentInfo: true, blocks: [formulaBox, context(1, q.q1), part(1, 'a', '1a', q.q1a), part(1, 'b', '1b', q.q1b),
        numberedPart(2, 'a', '2a', q.q2aStem, { followupMath: q.q2aIdentity }) ] },
      { withStudentInfo: false, blocks: [numberedPart(2, 'b', '2b', q.q2b,
        { displayNumber: false, pageBreakBefore: true }), numberedPart(3, 'a', '3a', q.q3a),
        numberedPart(3, 'b', '3b', q.q3bStem, { displayNumber: false, followupMath: q.q3bIdentity })] },
      { withStudentInfo: false, blocks: [Object.assign(context(4, q.q4Stem), { pageBreakBefore: true }),
        part(4, 'a', '4a', q.q4a), part(4, 'b', '4b', q.q4b),
        numberedPart(5, 'a', '5a', q.q5aStem, { followupMath: q.q5aIdentity })] },
      { withStudentInfo: false, blocks: [numberedPart(5, 'b', '5b', q.q5b,
        { displayNumber: false, pageBreakBefore: true }), numberedPart(6, '', '6', q.q6)] }
    ] };
  }
  function answerPages(steps) {
    return ANSWER_GROUPS.map(function (group, index) {
      var blocks = steps.filter(function (item) { return group.indexOf(item.question) >= 0; }).map(function (item) {
        var block = { kind: 'answerStep', text: item.text, mark: item.mark, markLabel: item.markLabel };
        if (item.check) block.check = true;
        return block;
      });
      if (index === 0) blocks.unshift({ kind: 'answerHeading', text: 'M = method mark; A = accuracy mark. Accept equivalent correct working.' });
      if (index === ANSWER_GROUPS.length - 1) blocks.push({ kind: 'answerHeading', text: 'Total: 30 marks (18M／12A).' });
      return { withStudentInfo: false, blocks: blocks };
    });
  }
  function generate(versionInput) {
    var versionNumber = parseVersion(versionInput), params = parametersFor(versionNumber), questions = buildQuestions(params);
    var steps = markingSteps(params, questions), paper = paperPages(questions, steps);
    var variationTypes = {};
    if (versionNumber > 1) {
      Object.keys(params).forEach(function (key) {
        var value = params[key]; variationTypes[key] = key + ':' + JSON.stringify(value);
      });
    }
    var marksTotal = answerTotals(steps);
    var answers = {
      q1a: pairText(questions.q1Angle), q1b: pairText(questions.q1Perimeter), q2a: 'identity', q2b: questions.q2Roots,
      q3a: questions.q3aAnswer, q3b: 'identity', q4a: pairText(questions.q4aAnswer), q4b: pairText(questions.q4bAnswer),
      q5a: 'identity', q5b: questions.q5bAnswer, q6: questions.q6Roots
    };
    return {
      id: ID, grade: 'm2', gradeLabel: 'S4 M2', subject: 'Mathematics', name: 'M2 Test 6 Retest (Trigonometry)',
      version: 'V' + versionNumber, academicYear: '2026-27 2nd term', defaultClass: 'M2', durationMinutes: 35,
      generalPaperHeaderParts: ['S4 M2', '2026-27 2nd term', 'Test 6'],
      generalPaperInstruction: 'Time allowed: 35 minutes. Show all working. Unless otherwise specified, give exact answers.',
      publicExamAnswerSpace: 'weighted-page-fill',
      publicExamAnswerGrouping: 'whole-question',
      totalMarks: TOTAL_MARKS, marks: clone(MARKS), marking: clone(MARKING),
      params: Object.assign({}, clone(params), versionNumber > 1 ? { variationTypes: variationTypes } : {}),
      questions: questions, answers: answers, answerSteps: steps, paperPages: paper.pages,
      answerPages: answerPages(steps), pageCount: 4, markingTotals: marksTotal,
      answerSpaceAllocations: paper.allocations
    };
  }
  function verify(versionInput) {
    try {
      var version = parseVersion(versionInput), result = generate(version), q = result.questions, p = result.params, errors = [];
      var totals = answerTotals(result.answerSteps);
      if (result.totalMarks !== 30 || totals.M !== 18 || totals.A !== 12) errors.push('mark-total');
      if (result.paperPages.length !== 4 || result.answerPages.length !== 4) errors.push('page-count');
      var formulaBoxes = result.paperPages[0].blocks.filter(function (block) { return block.kind === 'formulaBox'; });
      if (formulaBoxes.length !== 1 || formulaBoxes[0].title !== FORMULA_BOX.title ||
          JSON.stringify(formulaBoxes[0].leftFormulas) !== JSON.stringify(FORMULA_BOX.leftFormulas) ||
          formulaBoxes[0].rightFormula !== FORMULA_BOX.rightFormula ||
          result.answerPages.some(function (page) { return page.blocks.some(function (block) { return block.kind === 'formulaBox'; }); })) {
        errors.push('formula-box');
      }
      if (Math.abs(pairNumber(q.q1Angle) * p.q1.radius * p.q1.radius / 2 - pairNumber(q.q1Area)) > 1e-10) errors.push('q1-area');
      if (Math.abs(pairNumber(q.q1Perimeter) - (2 * p.q1.radius + p.q1.radius * pairNumber(q.q1Angle))) > 1e-10) errors.push('q1-perimeter');
      [0.23, 0.71, 1.31, 2.17, 4.1].forEach(function (x) {
        var lhs = 1 / (1 - Math.sin(x)) + 1 / (1 + Math.sin(x));
        if (Math.abs(lhs - 2 / Math.pow(Math.cos(x), 2)) > 1e-8) errors.push('q2-identity');
      });
      var c = p.q2.rightSide, alpha = Math.acos(Math.sqrt(2 / c));
      if (version > 1 && c !== 4 && c !== 8 / 3) errors.push('q2-standard-right-side');
      var expectedQ2Alpha = c === 8 ? '\\frac{\\pi}{3}' : c === 4 ? '\\frac{\\pi}{4}' : '\\frac{\\pi}{6}';
      var expectedQ2Roots = c === 8 ? 'x=\\frac{\\pi}{3},\\frac{2\\pi}{3},\\frac{4\\pi}{3},\\frac{5\\pi}{3}' :
        c === 4 ? 'x=\\frac{\\pi}{4},\\frac{3\\pi}{4},\\frac{5\\pi}{4},\\frac{7\\pi}{4}' :
          'x=\\frac{\\pi}{6},\\frac{5\\pi}{6},\\frac{7\\pi}{6},\\frac{11\\pi}{6}';
      if (q.q2Alpha !== expectedQ2Alpha || q.q2Roots !== expectedQ2Roots) errors.push('q2-standard-angle-text');
      [alpha, Math.PI - alpha, Math.PI + alpha, 2 * Math.PI - alpha].forEach(function (x) {
        if (Math.abs(2 / Math.pow(Math.cos(x), 2) - c) > 1e-8) errors.push('q2-solution');
      });
      var q3aRadians = Math.PI * p.q3a.numerator / p.q3a.denominator;
      var q3aExpected = p.q3a.numerator === 5 ? 2 + Math.sqrt(3) :
        p.q3a.numerator === 7 ? -2 - Math.sqrt(3) : p.q3a.numerator === 11 ? Math.sqrt(3) - 2 : 2 - Math.sqrt(3);
      if (Math.abs(Math.tan(q3aRadians) - q3aExpected) > 1e-10) errors.push('q3a-exact-angle');
      if (version > 1 && (p.q3a.denominator !== 12 || [5, 7, 11].indexOf(p.q3a.numerator) < 0)) errors.push('q3a-angle-range');
      [0.11, 0.73, 1.39, 2.44].forEach(function (x) {
        var a = p.q3b.numerator * Math.PI / p.q3b.denominator;
        var expectedCoefficient = 2 * Math.cos(a);
        var generatedCoefficient = q.q3bCoefficient === '1' ? 1 : q.q3bCoefficient === '−1' ? -1 :
          q.q3bCoefficient === '\\sqrt{2}' ? Math.sqrt(2) : q.q3bCoefficient === '−\\sqrt{2}' ? -Math.sqrt(2) :
          q.q3bCoefficient === '\\sqrt{3}' ? Math.sqrt(3) : -Math.sqrt(3);
        if (Math.abs(Math.cos(x + a) + Math.cos(x - a) - expectedCoefficient * Math.cos(x)) > 1e-10 ||
            Math.abs(expectedCoefficient - generatedCoefficient) > 1e-10) errors.push('q3b-identity');
      });
      if (version > 1 && !/^(1\/4|1\/6|2\/3|3\/4|5\/6)$/.test(p.q3b.numerator + '/' + p.q3b.denominator)) errors.push('q3b-angle-range');
      var sin = pairNumber(q.q4Sin), cos = pairNumber(q.q4Cos);
      if (Math.abs(sin * sin + cos * cos - 1) > 1e-10) errors.push('q4-pythagorean');
      if (Math.abs(2 * sin * cos - pairNumber(q.q4aAnswer)) > 1e-10 || Math.abs(cos * cos - sin * sin - pairNumber(q.q4bAnswer)) > 1e-10) errors.push('q4-double-angle');
      [0.21, 0.72, 1.28, 2.02].forEach(function (x) {
        if (Math.abs((1 - Math.cos(2 * x)) / Math.sin(2 * x) - Math.tan(x)) > 1e-9) errors.push('q5a-identity');
      });
      var q5Double = p.q5b.numerator * 2 * Math.PI / p.q5b.denominator;
      var q5Expected = p.q5b.denominator === 8 && p.q5b.numerator === 1 ? Math.sqrt(2) - 1 :
        p.q5b.denominator === 12 ? 2 - Math.sqrt(3) : Math.sqrt(2) + 1;
      if (Math.abs((1 - Math.cos(q5Double)) / Math.sin(q5Double) - q5Expected) > 1e-10 ||
          Math.abs(Math.tan(Math.PI * p.q5b.numerator / p.q5b.denominator) - q5Expected) > 1e-10) errors.push('q5b-answer');
      if (version > 1 && !((p.q5b.numerator === 1 && p.q5b.denominator === 12) ||
          (p.q5b.numerator === 3 && p.q5b.denominator === 8))) errors.push('q5b-angle-range');
      if (JSON.stringify(p.q3a) === JSON.stringify(p.q5b) || result.answers.q3a === result.answers.q5b) errors.push('q3a-q5b-repeat');
      var s1 = pairNumber(p.q6.root1), s2 = pairNumber(p.q6.root2), a6 = pairNumber(q.q6A), c6 = pairNumber(q.q6C);
      if ([1, -1, 0.5, -0.5].indexOf(s1) < 0 || [1, -1, 0.5, -0.5].indexOf(s2) < 0 ||
          Math.abs(a6) < 1e-10 || result.questions.q6.indexOf('\\sin^{-1}') >= 0) errors.push('q6-standard-roots');
      if (Math.abs((s1 + s2) * 2 - a6) > 1e-10 || Math.abs(1 + 2 * s1 * s2 - c6) > 1e-10) errors.push('q6-coefficients');
      [s1, s2].forEach(function (s) { if (Math.abs((1 - 2 * s * s + a6 * s) - c6) > 1e-10) errors.push('q6-root'); });
      var promptAndMarkingParts = Object.keys(q).map(function (key) { return String(q[key]); })
        .concat(result.answerSteps.map(function (item) { return item.text; }));
      var promptAndMarking = promptAndMarkingParts.join(' ');
      if (/\+−|−−|\+-|--/.test(promptAndMarking) || /(?:^|[+−-])1\\(?:sin|cos)\b/.test(promptAndMarking)) errors.push('malformed-sign-or-unit-trig-coefficient');
      if (promptAndMarkingParts.some(function (item) { return !hasBalancedParentheses(item); })) errors.push('unbalanced-parentheses');
      if (version === 1 && (q.q3bIdentity !== '\\cos(x+\\frac{\\pi}{3})+\\cos(x−\\frac{\\pi}{3})\\equiv\\cos x' ||
          q.q4a !== '$\\sin2\\theta$,' || q.q4b !== '$\\cos2\\theta$.')) errors.push('v1-source-wording');
      if (!result.answerSteps.some(function (item) { return item.text.indexOf('(2\\sin x−1)(\\sin x−1)=0') >= 0; }) && version === 1) {
        errors.push('q6-v1-factor-format');
      }
      if (!result.answerSteps.some(function (item) {
        return item.check && item.text.indexOf('\\cos\\alpha=\\frac{1}{2}') >= 0 && item.text.indexOf('\\frac{\\pi}{3}') >= 0;
      }) && version === 1) errors.push('q2-v1-basic-angle');
      if (result.answerSpaceAllocations && Object.keys(result.answerSpaceAllocations).some(function (key) {
        return result.answerSpaceAllocations[key].blankCm <= 0 || result.answerSpaceAllocations[key].weight <= 0;
      })) errors.push('answer-space-allocation');
      if (version > 1) {
        if (!p.variationTypes || Object.keys(p.variationTypes).length !== 7) errors.push('variation-types-missing');
        var prior = generate(version - 1).params;
        Object.keys(p.variationTypes).forEach(function (key) {
          if (JSON.stringify(p[key]) === JSON.stringify(prior[key])) errors.push(key + '-variation-repeat');
        });
        var fixedAnswers = generate(1).answers, previousAnswers = generate(version - 1).answers;
        ['q1a', 'q1b', 'q2b', 'q3a', 'q4a', 'q4b', 'q5b', 'q6'].forEach(function (key) {
          if (JSON.stringify(result.answers[key]) === JSON.stringify(fixedAnswers[key])) errors.push(key + '-fixed-answer-repeat');
          if (JSON.stringify(result.answers[key]) === JSON.stringify(previousAnswers[key])) errors.push(key + '-previous-answer-repeat');
        });
      }
      return { valid: errors.length === 0, version: result.version, answers: result.answers,
        marks: result.marks, markingTotals: totals, reasons: errors };
    } catch (error) {
      return { valid: false, version: String(versionInput), answers: {}, marks: MARKS,
        markingTotals: { M: 0, A: 0 }, reasons: [error.message] };
    }
  }
  return { ID: ID, FIXED: { V1: clone(FIXED_V1) }, MARKS: MARKS, MARKING: MARKING,
    generate: generate, verify: verify, parseVersion: parseVersion };
});
