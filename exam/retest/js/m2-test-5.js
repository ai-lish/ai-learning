(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.RetestM2Test5 = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var ID = 'm2-test-5';
  var MARKS = Object.freeze({ '1a': 2, '1b': 2, '2a': 2, '2b': 2,
    '3a': 3, '3b': 3, '4a': 3, '4b': 3 });
  var MARKING = Object.freeze({
    '1a': Object.freeze({ M: 1, A: 1 }), '1b': Object.freeze({ M: 1, A: 1 }),
    '2a': Object.freeze({ M: 1, A: 1 }), '2b': Object.freeze({ M: 1, A: 1 }),
    '3a': Object.freeze({ M: 2, A: 1 }), '3b': Object.freeze({ M: 2, A: 1 }),
    '4a': Object.freeze({ M: 2, A: 1 }), '4b': Object.freeze({ M: 2, A: 1 })
  });
  var FIXED_V1 = Object.freeze({
    q1: Object.freeze({ radius: 5, p: 8, q: 5 }),
    q2: Object.freeze({ opposite: 5, adjacent: 12, hypotenuse: 13, quadrant: 3 }),
    q3: Object.freeze({ identity: 'minus', value: 'N_HALF' }),
    q4a: Object.freeze({ fn: 'sin', angle: 1 }),
    q4b: Object.freeze({ identity: 1 })
  });
  var ORIGINAL = Object.freeze({
    q1: Object.freeze({ radius: 6, p: 4, q: 3 }),
    q2: Object.freeze({ opposite: 8, adjacent: 15, hypotenuse: 17, quadrant: 3 }),
    q3: Object.freeze({ identity: 'plus', value: 'P_HALF' }),
    q4a: Object.freeze({ fn: 'cos', angle: 1 }),
    q4b: Object.freeze({ identity: 0 })
  });
  var CACHE = { 1: FIXED_V1 };
  var FRONTIER = 1;
  var Q1_POOL = [];
  var Q2_POOL = [];
  var Q3_VALUES = ['P_SQRT2', 'N_SQRT2', 'P_SQRT3', 'N_SQRT3'];
  var Q4A_POOL = [];
  var Q4B_IDENTITIES = [0, 1, 2, 3];
  var Q3_ROOTS = {
    P_HALF: ['\\frac{\\pi}{6}', '\\frac{5\\pi}{6}'],
    N_HALF: ['\\frac{7\\pi}{6}', '\\frac{11\\pi}{6}'],
    P_SQRT2: ['\\frac{\\pi}{4}', '\\frac{3\\pi}{4}'],
    N_SQRT2: ['\\frac{5\\pi}{4}', '\\frac{7\\pi}{4}'],
    P_SQRT3: ['\\frac{\\pi}{3}', '\\frac{2\\pi}{3}'],
    N_SQRT3: ['\\frac{4\\pi}{3}', '\\frac{5\\pi}{3}']
  };
  var Q3_SIN = { P_HALF: 0.5, N_HALF: -0.5,
    P_SQRT2: Math.SQRT1_2, N_SQRT2: -Math.SQRT1_2,
    P_SQRT3: Math.sqrt(3) / 2, N_SQRT3: -Math.sqrt(3) / 2 };
  var Q3_SIN_TEX = { P_HALF: '\\frac12', N_HALF: '-\\frac12',
    P_SQRT2: '\\frac{\\sqrt2}{2}', N_SQRT2: '-\\frac{\\sqrt2}{2}',
    P_SQRT3: '\\frac{\\sqrt3}{2}', N_SQRT3: '-\\frac{\\sqrt3}{2}' };
  var Q3_ANGLE_VALUES = {
    P_HALF: [Math.PI / 6, 5 * Math.PI / 6],
    N_HALF: [7 * Math.PI / 6, 11 * Math.PI / 6],
    P_SQRT2: [Math.PI / 4, 3 * Math.PI / 4],
    N_SQRT2: [5 * Math.PI / 4, 7 * Math.PI / 4],
    P_SQRT3: [Math.PI / 3, 2 * Math.PI / 3],
    N_SQRT3: [4 * Math.PI / 3, 5 * Math.PI / 3]
  };
  var Q4A_EXACT = {
    sin1: '\\frac{\\sqrt{6}-\\sqrt{2}}{4}',
    sin5: '\\frac{\\sqrt{6}+\\sqrt{2}}{4}',
    sin7: '\\frac{\\sqrt{6}+\\sqrt{2}}{4}',
    sin11: '\\frac{\\sqrt{6}-\\sqrt{2}}{4}',
    cos1: '\\frac{\\sqrt{6}+\\sqrt{2}}{4}',
    cos5: '\\frac{\\sqrt{6}-\\sqrt{2}}{4}',
    cos7: '-\\frac{\\sqrt{6}-\\sqrt{2}}{4}',
    cos11: '-\\frac{\\sqrt{6}+\\sqrt{2}}{4}'
  };
  var Q4B_TEXT = [
    { left: '\\sin\\left(x+\\frac{\\pi}{3}\\right)+\\cos\\left(x+\\frac{\\pi}{6}\\right)', right: '\\sqrt{3}\\cos x' },
    { left: '\\cos\\left(x-\\frac{\\pi}{3}\\right)+\\sin\\left(x-\\frac{\\pi}{6}\\right)', right: '\\sqrt{3}\\sin x' },
    { left: '\\sin\\left(x+\\frac{\\pi}{6}\\right)+\\sin\\left(x-\\frac{\\pi}{6}\\right)', right: '\\sqrt{3}\\sin x' },
    { left: '\\cos\\left(x+\\frac{\\pi}{3}\\right)+\\cos\\left(x-\\frac{\\pi}{3}\\right)', right: '\\cos x' }
  ];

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
    if (d === 1) return sign + n;
    return sign + '\\frac{' + n + '}{' + d + '}';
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
    return function (max) {
      state ^= state << 13; state ^= state >>> 17; state ^= state << 5; state >>>= 0;
      return state % max;
    };
  }
  function choose(pool, version, key, accepts) {
    if (!pool.length) throw new Error('Empty candidate pool for ' + key + '.');
    var start = rngFor(ID + '|V' + version + '|' + key)(pool.length);
    for (var offset = 0; offset < pool.length; offset += 1) {
      var candidate = pool[(start + offset) % pool.length];
      if (accepts(candidate)) return clone(candidate);
    }
    throw new Error('No non-repeating candidate remains for V' + version + ' ' + key + '.');
  }
  function buildPools() {
    var denominators = [2, 3, 4, 5];
    for (var radius = 3; radius <= 9; radius += 1) {
      denominators.forEach(function (denominator) {
        for (var numerator = 1; numerator < denominator * 3; numerator += 1) {
          var theta = numerator / denominator;
          var perimeter = 2 * radius + radius * theta;
          var area = radius * radius * theta / 2;
          if (theta > 0.5 && theta < 3 && Number.isInteger(perimeter) && Number.isInteger(area)) {
            Q1_POOL.push({ radius: radius, p: numerator, q: denominator });
          }
        }
      });
    }
    [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]].forEach(function (triple) {
      [[triple[0], triple[1]], [triple[1], triple[0]]].forEach(function (legs) {
        [2, 3, 4].forEach(function (quadrant) {
          Q2_POOL.push({ opposite: legs[0], adjacent: legs[1],
            hypotenuse: triple[2], quadrant: quadrant });
        });
      });
    });
    [1, 5, 7, 11].forEach(function (angle) {
      ['sin', 'cos'].forEach(function (fn) {
        if (!(angle === 1 && (fn === 'sin' || fn === 'cos'))) {
          Q4A_POOL.push({ fn: fn, angle: angle });
        }
      });
    });
  }
  buildPools();

  function q1Theta(params) { return params.p / params.q; }
  function q1Area(params) { return params.radius * params.radius * params.p / (2 * params.q); }
  function signX(quadrant) { return quadrant === 2 || quadrant === 3 ? -1 : 1; }
  function signY(quadrant) { return quadrant === 3 || quadrant === 4 ? -1 : 1; }
  function q2Tan(params) {
    return fraction(signY(params.quadrant) * signX(params.quadrant) * params.opposite, params.adjacent);
  }
  function q2Sec(params) { return fraction(signX(params.quadrant) * params.hypotenuse, params.adjacent); }
  function q2Cosec(params) { return fraction(signY(params.quadrant) * params.hypotenuse, params.opposite); }
  function q3Rhs(value) {
    if (value === 'P_HALF') return '4';
    if (value === 'N_HALF') return '-4';
    if (value === 'P_SQRT2') return '2\\sqrt{2}';
    if (value === 'N_SQRT2') return '-2\\sqrt{2}';
    if (value === 'P_SQRT3') return '\\frac{4}{\\sqrt{3}}';
    return '-\\frac{4}{\\sqrt{3}}';
  }
  function q4aAngleText(angle) {
    return angle + '\\frac{\\pi}{12}';
  }
  function q4aFnTex(fn) { return fn === 'sin' ? '\\sin' : '\\cos'; }
  function q4aValue(params) { return Q4A_EXACT[params.fn + params.angle]; }
  function q4aNumber(params) {
    var radians = params.angle * Math.PI / 12;
    return params.fn === 'sin' ? Math.sin(radians) : Math.cos(radians);
  }
  function q4aCombo(params) { return params.fn + ':' + params.angle; }
  function answersFor(params) {
    return {
      q1a: fraction(params.q1.p, params.q1.q), q1b: String(q1Area(params.q1)),
      q2a: q2Sec(params.q2), q2b: q2Cosec(params.q2),
      q3a: '2\\operatorname{cosec} x', q3b: Q3_ROOTS[params.q3.value].join('\\;\\text{or}\\;'),
      q4a: q4aValue(params.q4a), q4b: Q4B_TEXT[params.q4b.identity].right
    };
  }
  function signatures(params) { return answersFor(params); }
  function notRepeated(key, value, priorParams) {
    var blocked = [signatures(ORIGINAL), signatures(FIXED_V1)];
    if (priorParams) blocked.push(signatures(priorParams));
    return blocked.every(function (answers) { return String(answers[key]) !== String(value); });
  }
  function chooseGenerated(version, previous) {
    var q1 = choose(Q1_POOL, version, 'q1', function (candidate) {
      var candidateAnswers = { q1a: fraction(candidate.p, candidate.q), q1b: String(q1Area(candidate)) };
      return notRepeated('q1a', candidateAnswers.q1a, previous) &&
        notRepeated('q1b', candidateAnswers.q1b, previous);
    });
    var q2 = choose(Q2_POOL, version, 'q2', function (candidate) {
      var candidateAnswers = { q2a: q2Sec(candidate), q2b: q2Cosec(candidate) };
      return notRepeated('q2a', candidateAnswers.q2a, previous) &&
        notRepeated('q2b', candidateAnswers.q2b, previous);
    });
    var q3 = { identity: version % 2 === 0 ? 'plus' : 'minus' };
    q3.value = choose(Q3_VALUES, version, 'q3b', function (value) {
      return notRepeated('q3b', Q3_ROOTS[value].join('\\;\\text{or}\\;'), previous);
    });
    var q4a = choose(Q4A_POOL, version, 'q4a', function (candidate) {
      return q4aCombo(candidate) !== q4aCombo(previous.q4a) &&
        q4aValue(candidate) !== q4aValue(previous.q4a);
    });
    var q4b = { identity: Q4B_IDENTITIES[rngFor(ID + '|V' + version + '|q4b')(Q4B_IDENTITIES.length)] };
    return { q1: q1, q2: q2, q3: q3, q4a: q4a, q4b: q4b };
  }
  function parametersFor(number) {
    while (FRONTIER < number) {
      var nextVersion = FRONTIER + 1;
      CACHE[nextVersion] = chooseGenerated(nextVersion, CACHE[FRONTIER]);
      FRONTIER = nextVersion;
    }
    return clone(CACHE[number]);
  }
  function pi12(angle) { return angle === 1 ? '\\frac{\\pi}{12}' : '\\frac{' + angle + '\\pi}{12}'; }
  function hintFor(angle) {
    if (angle === 1) return '\\frac{\\pi}{12}=\\frac{\\pi}{4}-\\frac{\\pi}{6}';
    if (angle === 5) return '\\frac{5\\pi}{12}=\\frac{\\pi}{4}+\\frac{\\pi}{6}';
    if (angle === 7) return '\\frac{7\\pi}{12}=\\frac{\\pi}{3}+\\frac{\\pi}{4}';
    return '\\frac{11\\pi}{12}=\\frac{3\\pi}{4}+\\frac{\\pi}{6}';
  }
  function questionText(params) {
    var theta = fraction(params.q1.p, params.q1.q);
    var q2 = params.q2;
    var identity = params.q3.identity === 'minus' ?
      '\\frac{1-\\cos x}{\\sin x}+\\frac{\\sin x}{1-\\cos x}' :
      '\\frac{\\sin x}{1+\\cos x}+\\frac{1+\\cos x}{\\sin x}';
    var q4a = params.q4a;
    var q4b = Q4B_TEXT[params.q4b.identity];
    return {
      q1a: 'A sector of a circle has radius $' + params.q1.radius + '\\,\\mathrm{cm}$ and perimeter $' +
        (2 * params.q1.radius + params.q1.radius * q1Theta(params.q1)) + '\\,\\mathrm{cm}$. Find the angle of the sector in radians.',
      q1b: 'Find the area of the sector.',
      q2a: 'Given that $\\tan\\theta=' + q2Tan(q2) + '$ and ' +
        (q2.quadrant === 2 ? '$90^\\circ<\\theta<180^\\circ$' :
          q2.quadrant === 3 ? '$180^\\circ<\\theta<270^\\circ$' : '$270^\\circ<\\theta<360^\\circ$') +
        ', find, without using a calculator, the exact value of $\\sec\\theta$.',
      q2b: 'Hence, find the exact value of $\\operatorname{cosec}\\theta$.',
      q3a: 'Prove that $' + identity + '\\equiv 2\\operatorname{cosec} x$.',
      q3b: 'Hence, solve $' + identity + '=' + q3Rhs(params.q3.value) +
        '$ for $0\\leq x<2\\pi$.',
      q4a: 'Find the exact value of $' + q4aFnTex(q4a.fn) + '\\left(' + pi12(q4a.angle) + '\\right)$. ' +
        '(Hint: $' + hintFor(q4a.angle) + '$.)',
      q4b: 'Prove that $' + q4b.left + '\\equiv ' + q4b.right + '$.'
    };
  }
  function q3Proof(params) {
    var form = params.q3.identity === 'minus' ?
      '\\frac{1-\\cos x}{\\sin x}+\\frac{\\sin x}{1-\\cos x}' :
      '\\frac{\\sin x}{1+\\cos x}+\\frac{1+\\cos x}{\\sin x}';
    var middle = params.q3.identity === 'minus' ?
      '\\frac{(1-\\cos x)^2+\\sin^2x}{\\sin x(1-\\cos x)}' :
      '\\frac{\\sin^2x+(1+\\cos x)^2}{\\sin x(1+\\cos x)}';
    var numerator = params.q3.identity === 'minus' ? '2(1-\\cos x)' : '2(1+\\cos x)';
    var denominator = params.q3.identity === 'minus' ? '\\sin x(1-\\cos x)' : '\\sin x(1+\\cos x)';
    return [
      { text: '3(a) $' + form + '=' + middle + '$', mark: '(1M)' },
      { text: '      $=\\frac{' + numerator + '}{' + denominator + '}=\\frac{2}{\\sin x}$', mark: '(1M)' },
      { text: '      $=2\\operatorname{cosec} x$. Hence, the identity is proved.', mark: '(1A)' }
    ];
  }
  function q3Solve(params) {
    var roots = Q3_ROOTS[params.q3.value];
    var right = q3Rhs(params.q3.value);
    return [
      { text: '3(b) From (a), $2\\operatorname{cosec} x=' + right + '$; hence, $\\sin x=' +
        Q3_SIN_TEX[params.q3.value] + '$.', mark: '(1M)' },
      { text: '      The candidate angles in $0\\leq x<2\\pi$ are $' + roots.join('\\;\\text{or}\\;') + '$.', mark: '(1M)' },
      { text: '      All these angles are in the domain of the original expression. Therefore, $x=' + roots.join('\\;\\text{or}\\;') + '$.', mark: '(1A)' }
    ];
  }
  function q4bProof(identity) {
    if (identity === 0) return [
      { text: '4(b) $\\sin(x+\\frac{\\pi}{3})=\\frac12\\sin x+\\frac{\\sqrt3}{2}\\cos x$,', mark: '(1M)' },
      { text: '$\\cos(x+\\frac{\\pi}{6})=\\frac{\\sqrt3}{2}\\cos x-\\frac12\\sin x$.', mark: '(1M)' },
      { text: '      Adding the two equations gives $\\sqrt3\\cos x$. Hence, the identity is proved.', mark: '(1A)' }
    ];
    if (identity === 1) return [
      { text: '4(b) $\\cos(x-\\frac{\\pi}{3})=\\frac12\\cos x+\\frac{\\sqrt3}{2}\\sin x$,', mark: '(1M)' },
      { text: '$\\sin(x-\\frac{\\pi}{6})=\\frac{\\sqrt3}{2}\\sin x-\\frac12\\cos x$.', mark: '(1M)' },
      { text: '      Adding the two equations gives $\\sqrt3\\sin x$. Hence, the identity is proved.', mark: '(1A)' }
    ];
    if (identity === 2) return [
      { text: '4(b) $\\sin(x+\\frac{\\pi}{6})=\\frac{\\sqrt3}{2}\\sin x+\\frac12\\cos x$,', mark: '(1M)' },
      { text: '$\\sin(x-\\frac{\\pi}{6})=\\frac{\\sqrt3}{2}\\sin x-\\frac12\\cos x$.', mark: '(1M)' },
      { text: '      Adding the two equations gives $\\sqrt3\\sin x$. Hence, the identity is proved.', mark: '(1A)' }
    ];
    return [
      { text: '4(b) $\\cos(x+\\frac{\\pi}{3})=\\frac12\\cos x-\\frac{\\sqrt3}{2}\\sin x$,', mark: '(1M)' },
      { text: '$\\cos(x-\\frac{\\pi}{3})=\\frac12\\cos x+\\frac{\\sqrt3}{2}\\sin x$.', mark: '(1M)' },
      { text: '      Adding the two equations gives $\\cos x$. Hence, the identity is proved.', mark: '(1A)' }
    ];
  }
  function answerSteps(params) {
    var theta = fraction(params.q1.p, params.q1.q);
    var q1AreaText = String(q1Area(params.q1));
    var q2 = params.q2, q3 = params.q3, q4a = params.q4a;
    var roots = Q3_ROOTS[q3.value];
    var steps = [
      { question: '1', text: '1(a) Let $\\theta$ be the angle subtended at the centre. Perimeter $=2r+r\\theta$, so $' +
        (2 * params.q1.radius + params.q1.radius * q1Theta(params.q1)) + '=2(' + params.q1.radius + ')+' + params.q1.radius + '\\theta$.', mark: '(1M)' },
      { question: '1', text: '      $\\theta=' + theta + '\\,\\mathrm{rad}$.', mark: '(1A)' },
      { question: '1', text: '1(b) Area of sector $=\\frac12r^2\\theta=\\frac12(' + params.q1.radius + ')^2(' + theta + ')=' + q1AreaText + '\\,\\mathrm{cm}^2$.', mark: '(1M)(1A)' },
      { question: '2', text: '2(a) By Pythagoras\' theorem, the hypotenuse is $' + q2.hypotenuse + '$. Since $\\theta$ lies in Quadrant ' + q2.quadrant + ', ', mark: '(1M)' },
      { question: '2', text: '      $\\sec\\theta=' + q2Sec(q2) + '$.', mark: '(1A)' },
      { question: '2', text: '2(b) Similarly, $\\operatorname{cosec}\\theta=' + q2Cosec(q2) + '$.', mark: '(1M)(1A)' }
    ].concat(q3Proof(params), q3Solve(params));
    steps = steps.concat([
      { question: '4', text: '4(a) Using a compound-angle formula, expand $' + q4aFnTex(params.q4a.fn) + '\\left(' + pi12(q4a.angle) + '\\right)$.', mark: '(1M)' },
      { question: '4', text: '      Substitute $\\sin\\frac{\\pi}{4}=\\cos\\frac{\\pi}{4}=\\frac{\\sqrt2}{2}$, $\\sin\\frac{\\pi}{6}=\\frac12$ and $\\cos\\frac{\\pi}{6}=\\frac{\\sqrt3}{2}$, and simplify to $' + q4aValue(q4a) + '$.', mark: '(1M)(1A)' }
    ], q4bProof(params.q4b.identity));
    return steps;
  }
  function pagesFor(params, questions) {
    function q(number, label, key, marks, lines) {
      return { kind: 'question', number: String(number), subquestionLabel: label,
        text: questions[key], marks: marks, answerLineCount: lines || 2 };
    }
    function sub(label, key, marks, lines) {
      return { kind: 'subquestion', label: label, alignWithQuestion: true,
        text: questions[key], marks: marks, answerLineCount: lines || 2 };
    }
    var first = [q(1, 'a', 'q1a', MARKS['1a'], 2), sub('b', 'q1b', MARKS['1b'], 2),
      { kind: 'spacer', cm: 0.6 }, q(2, 'a', 'q2a', MARKS['2a'], 2), sub('b', 'q2b', MARKS['2b'], 2)];
    var second = [q(3, 'a', 'q3a', MARKS['3a'], 3), sub('b', 'q3b', MARKS['3b'], 3),
      { kind: 'spacer', cm: 0.5 }, q(4, 'a', 'q4a', MARKS['4a'], 3), sub('b', 'q4b', MARKS['4b'], 3)];
    return [{ withStudentInfo: true, blocks: first }, { withStudentInfo: false, blocks: second }];
  }
  function validateParams(params, version) {
    var errors = [];
    var theta = q1Theta(params.q1), perimeter = 2 * params.q1.radius + params.q1.radius * theta;
    var area = q1Area(params.q1);
    if (!Number.isInteger(params.q1.radius) || params.q1.radius < 3 || params.q1.radius > 9 ||
        !Number.isInteger(params.q1.p) || !Number.isInteger(params.q1.q) || params.q1.p <= 0 ||
        params.q1.q < 2 || params.q1.q > 5 ||
        [2, 3, 4, 5].indexOf(params.q1.q) < 0 || !(theta > 0.5 && theta < 3) ||
        !Number.isInteger(perimeter) || !Number.isInteger(area)) errors.push('q1-range-integrality');
    if (params.q2.hypotenuse * params.q2.hypotenuse !==
        params.q2.opposite * params.q2.opposite + params.q2.adjacent * params.q2.adjacent ||
        Q2_POOL.every(function (candidate) {
          return candidate.opposite !== params.q2.opposite || candidate.adjacent !== params.q2.adjacent ||
            candidate.hypotenuse !== params.q2.hypotenuse;
        }) ||
        [2, 3, 4].indexOf(params.q2.quadrant) < 0) errors.push('q2-pythagorean-quadrant');
    if (Math.abs(Math.tan(Math.atan2(signY(params.q2.quadrant) * params.q2.opposite,
        signX(params.q2.quadrant) * params.q2.adjacent)) -
        signY(params.q2.quadrant) * signX(params.q2.quadrant) * params.q2.opposite / params.q2.adjacent) > 1e-10) {
      errors.push('q2-tangent-sign');
    }
    if (['plus', 'minus'].indexOf(params.q3.identity) < 0 ||
        !Q3_SIN_TEX[params.q3.value] || !Q3_ROOTS[params.q3.value]) errors.push('q3-root-pool');
    else {
      Q3_ANGLE_VALUES[params.q3.value].forEach(function (angle) {
        if (Math.abs(Math.sin(angle) - Q3_SIN[params.q3.value]) > 1e-10 ||
            Math.abs(Math.sin(angle)) < 1e-10) errors.push('q3-root-verification');
      });
    }
    if (['sin', 'cos'].indexOf(params.q4a.fn) < 0 || [1, 5, 7, 11].indexOf(params.q4a.angle) < 0 ||
        Math.abs(q4aNumber(params.q4a) - exactQ4aNumber(params.q4a)) > 1e-10) errors.push('q4a-exact-value');
    var identity = Q4B_TEXT[params.q4b.identity];
    if (!identity || !verifyIdentity(params.q4b.identity) || !verifyIdentityExpansion(params.q4b.identity)) errors.push('q4b-identity');
    if (version > 1) {
      var previous = parametersFor(version - 1);
      var currentAnswers = answersFor(params), previousAnswers = answersFor(previous);
      if (q4aCombo(params.q4a) === q4aCombo(previous.q4a) || q4aValue(params.q4a) === q4aValue(previous.q4a)) errors.push('q4a-adjacent-repeat');
      ['q1a', 'q1b', 'q2a', 'q2b', 'q3b'].forEach(function (key) {
        if (String(currentAnswers[key]) === String(previousAnswers[key])) errors.push(key + '-adjacent-repeat');
        if (String(currentAnswers[key]) === String(answersFor(ORIGINAL)[key]) ||
            String(currentAnswers[key]) === String(answersFor(FIXED_V1)[key])) errors.push(key + '-baseline-repeat');
      });
      if (Q4A_POOL.map(q4aCombo).indexOf(q4aCombo(params.q4a)) < 0 ||
          q4aCombo(params.q4a) === q4aCombo(ORIGINAL.q4a) ||
          q4aCombo(params.q4a) === q4aCombo(FIXED_V1.q4a)) errors.push('q4a-combination-baseline-repeat');
    }
    return { valid: errors.length === 0, reasons: errors,
      algebra: { q1Perimeter: perimeter, q1Area: area, q2Tan: q2Tan(params.q2), q2Sec: q2Sec(params.q2), q2Cosec: q2Cosec(params.q2) } };
  }
  function exactQ4aNumber(params) {
    var root6 = Math.sqrt(6), root2 = Math.sqrt(2), value = q4aValue(params);
    var numeric = (root6 + root2) / 4;
    if (value.indexOf('\\sqrt{6}-\\sqrt{2}') >= 0) numeric = (root6 - root2) / 4;
    if (value.charAt(0) === '-') numeric *= -1;
    return numeric;
  }
  function verifyIdentity(index) {
    var samples = [-2.1, -0.7, 0, 0.4, 1.8, 3.2];
    return samples.every(function (x) {
      var left;
      if (index === 0) left = Math.sin(x + Math.PI / 3) + Math.cos(x + Math.PI / 6);
      else if (index === 1) left = Math.cos(x - Math.PI / 3) + Math.sin(x - Math.PI / 6);
      else if (index === 2) left = Math.sin(x + Math.PI / 6) + Math.sin(x - Math.PI / 6);
      else left = Math.cos(x + Math.PI / 3) + Math.cos(x - Math.PI / 3);
      var right = index === 0 ? Math.sqrt(3) * Math.cos(x) :
        index === 3 ? Math.cos(x) : Math.sqrt(3) * Math.sin(x);
      return Math.abs(left - right) < 1e-10;
    });
  }
  function verifyIdentityExpansion(index) {
    var root3 = Math.sqrt(3), sinCoefficient, cosCoefficient;
    if (index === 0) {
      sinCoefficient = Math.cos(Math.PI / 3) - Math.sin(Math.PI / 6);
      cosCoefficient = Math.sin(Math.PI / 3) + Math.cos(Math.PI / 6);
    } else if (index === 1) {
      sinCoefficient = Math.sin(Math.PI / 3) + Math.cos(Math.PI / 6);
      cosCoefficient = Math.cos(Math.PI / 3) - Math.sin(Math.PI / 6);
    } else if (index === 2) {
      sinCoefficient = 2 * Math.cos(Math.PI / 6);
      cosCoefficient = Math.sin(Math.PI / 6) - Math.sin(Math.PI / 6);
    } else {
      sinCoefficient = -Math.sin(Math.PI / 3) + Math.sin(Math.PI / 3);
      cosCoefficient = 2 * Math.cos(Math.PI / 3);
    }
    var expectedSin = index === 1 || index === 2 ? root3 : 0;
    var expectedCos = index === 0 ? root3 : index === 3 ? 1 : 0;
    return Math.abs(sinCoefficient - expectedSin) < 1e-12 &&
      Math.abs(cosCoefficient - expectedCos) < 1e-12;
  }
  function answerMarkTotals(steps) {
    return steps.reduce(function (totals, step) {
      var matches = String(step.mark || '').match(/\((\d+)(M|A)\)/g) || [];
      matches.forEach(function (match) {
        var parsed = match.match(/\((\d+)(M|A)\)/);
        totals[parsed[2]] += Number(parsed[1]);
      });
      return totals;
    }, { M: 0, A: 0 });
  }
  function generate(versionInput) {
    var versionNumber = parseVersion(versionInput), version = 'V' + versionNumber;
    var params = parametersFor(versionNumber), validation = validateParams(params, versionNumber);
    if (!validation.valid) throw new Error(version + ' failed verification: ' + validation.reasons.join(', '));
    var questions = questionText(params), answers = answersFor(params), steps = answerSteps(params);
    var pages = pagesFor(params, questions);
    var firstSteps = steps.filter(function (step) { return ['1', '2', '3'].indexOf(step.question) >= 0; });
    var secondSteps = steps.filter(function (step) { return step.question === '4'; });
    return {
      id: ID, grade: 'm2', gradeLabel: 'S4 M2', subject: 'Mathematics',
      name: 'Test 5 Retest (Radian Measure and Trigonometric Functions)', version: version,
      totalMarks: 20, timeAllowedMinutes: 25, params: params, questions: questions,
      answers: answers, answerSteps: steps, marks: Object.assign({}, MARKS), marking: MARKING,
      paperPages: pages,
      answerPages: [
        { withStudentInfo: false, blocks: [{ kind: 'answerHeading', text: 'M = method mark; A = accuracy mark.' }].concat(firstSteps.map(function (step) { return { kind: 'answerStep', text: step.text, mark: step.mark }; })) },
        { withStudentInfo: false, blocks: secondSteps.map(function (step) { return { kind: 'answerStep', text: step.text, mark: step.mark }; }).concat([{ kind: 'answerHeading', text: 'Total: 20 marks = 12M + 8A.' }]) }
      ],
      pageCount: 2, academicYear: '2026-27 2nd term'
    };
  }
  function verify(versionInput) {
    try {
      var number = parseVersion(versionInput), result = generate(number);
      var totals = answerMarkTotals(result.answerSteps);
      var errors = validateParams(result.params, number).reasons;
      if (result.totalMarks !== 20 || totals.M !== 12 || totals.A !== 8) errors.push('mark-total');
      if (result.paperPages.length !== 2 || result.answerPages.length !== 2) errors.push('page-count');
      return { valid: errors.length === 0, version: result.version, answers: result.answers,
        marks: result.marks, markingTotals: totals, reasons: errors };
    } catch (error) {
      return { valid: false, version: String(versionInput), answers: {}, marks: MARKS,
        markingTotals: { M: 0, A: 0 }, reasons: [error.message] };
    }
  }
  return { ID: ID, FIXED: { V1: FIXED_V1 }, MARKS: MARKS, MARKING: MARKING,
    generate: generate, verify: verify };
});
