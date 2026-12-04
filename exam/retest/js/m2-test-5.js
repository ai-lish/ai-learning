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
  var Q1_DEGREE_POOL = [];
  var Q2_POOL = [];
  var Q3_VALUES = ['P_SQRT2', 'N_SQRT2', 'P_SQRT3', 'N_SQRT3'];
  var Q4A_POOL = [];
  var Q4A_REVERSE_POOLS = {
    'sin-addition': [[47, 13], [40, 20], [100, 20], [70, 50], [85, 50], [100, 50]],
    'sin-difference': [[70, 40], [100, 55], [100, 70], [50, 20], [80, 50], [10, 70]],
    'cos-addition': [[100, 20], [110, 25], [100, 50], [70, 50], [115, 20], [130, 20]],
    'cos-difference': [[47, 17], [100, 40], [25, 145], [20, 155], [10, 160], [70, 40]],
    'tan-addition': [[20, 10], [25, 20], [40, 20], [50, 70], [65, 70], [80, 70]],
    'tan-difference': [[40, 70], [70, 10], [20, 50], [25, 70], [20, 80], [65, 20]]
  };
  var Q4A_STANDARD_TEX = {
    sin: { '-60': '-\\frac{\\sqrt3}{2}', '-45': '-\\frac{\\sqrt2}{2}', '-30': '-\\frac12',
      '30': '\\frac12', '45': '\\frac{\\sqrt2}{2}', '60': '\\frac{\\sqrt3}{2}',
      '120': '\\frac{\\sqrt3}{2}', '135': '\\frac{\\sqrt2}{2}', '150': '\\frac12' },
    cos: { '-60': '\\frac12', '-45': '\\frac{\\sqrt2}{2}', '-30': '\\frac{\\sqrt3}{2}',
      '30': '\\frac{\\sqrt3}{2}', '45': '\\frac{\\sqrt2}{2}', '60': '\\frac12',
      '120': '-\\frac12', '135': '-\\frac{\\sqrt2}{2}', '150': '-\\frac{\\sqrt3}{2}',
      '180': '-1', '-120': '-\\frac12', '-135': '-\\frac{\\sqrt2}{2}', '-150': '-\\frac{\\sqrt3}{2}' },
    tan: { '-60': '-\\sqrt3', '-45': '-1', '-30': '-\\frac{\\sqrt3}{3}',
      '30': '\\frac{\\sqrt3}{3}', '45': '1', '60': '\\sqrt3',
      '120': '-\\sqrt3', '135': '-1', '150': '-\\frac{\\sqrt3}{3}',
      '15': '2-\\sqrt3', '75': '2+\\sqrt3',
      '-120': '\\sqrt3', '-135': '1', '-150': '\\frac{\\sqrt3}{3}',
      '-15': '\\sqrt3-2', '-75': '-2-\\sqrt3' }
  };
  var Q4B_IDENTITIES = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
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
  var Q3_COS_ANGLE_VALUES = {
    P_HALF: [Math.PI / 3, 5 * Math.PI / 3], N_HALF: [2 * Math.PI / 3, 4 * Math.PI / 3],
    P_SQRT2: [Math.PI / 4, 7 * Math.PI / 4], N_SQRT2: [3 * Math.PI / 4, 5 * Math.PI / 4],
    P_SQRT3: [Math.PI / 6, 11 * Math.PI / 6], N_SQRT3: [5 * Math.PI / 6, 7 * Math.PI / 6]
  };
  var Q3_TAN_VALUES = {
    P_ONE: 1, N_ONE: -1, P_SQRT3: Math.sqrt(3), N_SQRT3: -Math.sqrt(3),
    P_INV_SQRT3: 1 / Math.sqrt(3), N_INV_SQRT3: -1 / Math.sqrt(3)
  };
  var Q3_TAN_TEX = { P_ONE: '1', N_ONE: '-1', P_SQRT3: '\\sqrt{3}', N_SQRT3: '-\\sqrt{3}',
    P_INV_SQRT3: '\\frac{1}{\\sqrt{3}}', N_INV_SQRT3: '-\\frac{1}{\\sqrt{3}}' };
  var Q3_TAN_ANGLE_VALUES = {
    P_ONE: [Math.PI / 4, 5 * Math.PI / 4], N_ONE: [3 * Math.PI / 4, 7 * Math.PI / 4],
    P_SQRT3: [Math.PI / 3, 4 * Math.PI / 3], N_SQRT3: [2 * Math.PI / 3, 5 * Math.PI / 3],
    P_INV_SQRT3: [Math.PI / 6, 7 * Math.PI / 6], N_INV_SQRT3: [5 * Math.PI / 6, 11 * Math.PI / 6]
  };
  var Q3_COS_ROOTS = {
    P_HALF: ['\\frac{\\pi}{3}', '\\frac{5\\pi}{3}'], N_HALF: ['\\frac{2\\pi}{3}', '\\frac{4\\pi}{3}'],
    P_SQRT2: ['\\frac{\\pi}{4}', '\\frac{7\\pi}{4}'], N_SQRT2: ['\\frac{3\\pi}{4}', '\\frac{5\\pi}{4}'],
    P_SQRT3: ['\\frac{\\pi}{6}', '\\frac{11\\pi}{6}'], N_SQRT3: ['\\frac{5\\pi}{6}', '\\frac{7\\pi}{6}']
  };
  var Q3_TAN_ROOTS = {
    P_ONE: ['\\frac{\\pi}{4}', '\\frac{5\\pi}{4}'], N_ONE: ['\\frac{3\\pi}{4}', '\\frac{7\\pi}{4}'],
    P_SQRT3: ['\\frac{\\pi}{3}', '\\frac{4\\pi}{3}'], N_SQRT3: ['\\frac{2\\pi}{3}', '\\frac{5\\pi}{3}'],
    P_INV_SQRT3: ['\\frac{\\pi}{6}', '\\frac{7\\pi}{6}'], N_INV_SQRT3: ['\\frac{5\\pi}{6}', '\\frac{11\\pi}{6}']
  };
  var Q3_COT_ROOTS = {
    P_ONE: Q3_TAN_ROOTS.P_ONE, N_ONE: Q3_TAN_ROOTS.N_ONE,
    P_SQRT3: Q3_TAN_ROOTS.P_INV_SQRT3, N_SQRT3: Q3_TAN_ROOTS.N_INV_SQRT3,
    P_INV_SQRT3: Q3_TAN_ROOTS.P_SQRT3, N_INV_SQRT3: Q3_TAN_ROOTS.N_SQRT3
  };
  var Q3_IDENTITY_TEXT = [
    { type: 'double-ratio-minus', left: '\\frac{1-\\cos x}{\\sin x}+\\frac{\\sin x}{1-\\cos x}', right: '2\\operatorname{cosec} x', target: 'cosec' },
    { type: 'double-ratio-plus', left: '\\frac{\\sin x}{1+\\cos x}+\\frac{1+\\cos x}{\\sin x}', right: '2\\operatorname{cosec} x', target: 'cosec' },
    { type: 'cos-over-one-minus-sin', left: '\\frac{\\cos x}{1-\\sin x}+\\frac{1-\\sin x}{\\cos x}', right: '2\\sec x', target: 'sec' },
    { type: 'cos-over-one-plus-sin', left: '\\frac{\\cos x}{1+\\sin x}+\\frac{1+\\sin x}{\\cos x}', right: '2\\sec x', target: 'sec' },
    { type: 'sec-square', left: '\\frac{1}{1-\\sin x}+\\frac{1}{1+\\sin x}', right: '2\\sec^2 x', target: 'sec2' },
    { type: 'cosec-square', left: '\\frac{1}{1-\\cos x}+\\frac{1}{1+\\cos x}', right: '2\\operatorname{cosec}^2 x', target: 'cosec2' },
    { type: 'tan-from-sec', left: '\\frac{\\sec x-\\cos x}{\\sin x}', right: '\\tan x', target: 'tan' },
    { type: 'cot-from-cosec', left: '\\frac{\\operatorname{cosec} x-\\sin x}{\\cos x}', right: '\\cot x', target: 'cot' }
  ];
  var Q4A_EXACT = {
    sin1: '\\frac{\\sqrt{6}-\\sqrt{2}}{4}',
    sin5: '\\frac{\\sqrt{6}+\\sqrt{2}}{4}',
    sin7: '\\frac{\\sqrt{6}+\\sqrt{2}}{4}',
    sin11: '\\frac{\\sqrt{6}-\\sqrt{2}}{4}',
    cos1: '\\frac{\\sqrt{6}+\\sqrt{2}}{4}',
    cos5: '\\frac{\\sqrt{6}-\\sqrt{2}}{4}',
    cos7: '-\\frac{\\sqrt{6}-\\sqrt{2}}{4}',
    cos11: '-\\frac{\\sqrt{6}+\\sqrt{2}}{4}',
    tan1: '2-\\sqrt{3}', tan5: '2+\\sqrt{3}',
    tan7: '-(2+\\sqrt{3})', tan11: '-(2-\\sqrt{3})'
  };
  var Q4B_TEXT = [
    { left: '\\sin\\left(x+\\frac{\\pi}{3}\\right)+\\cos\\left(x+\\frac{\\pi}{6}\\right)', right: '\\sqrt{3}\\cos x' },
    { left: '\\cos\\left(x-\\frac{\\pi}{3}\\right)+\\sin\\left(x-\\frac{\\pi}{6}\\right)', right: '\\sqrt{3}\\sin x' },
    { left: '\\sin\\left(x+\\frac{\\pi}{6}\\right)+\\sin\\left(x-\\frac{\\pi}{6}\\right)', right: '\\sqrt{3}\\sin x' },
    { left: '\\cos\\left(x+\\frac{\\pi}{3}\\right)+\\cos\\left(x-\\frac{\\pi}{3}\\right)', right: '\\cos x' },
    { left: '\\sin(x+y)+\\sin(x-y)', right: '2\\sin x\\cos y' },
    { left: '\\cos(x-y)-\\cos(x+y)', right: '2\\sin x\\sin y' },
    { left: '\\sin(x+y)\\sin(x-y)', right: '\\sin^2x-\\sin^2y' },
    { left: '\\cos(x+y)\\cos(x-y)', right: '\\cos^2x-\\sin^2y' },
    { left: '\\tan\\left(x+\\frac{\\pi}{4}\\right)', right: '\\frac{1+\\tan x}{1-\\tan x}' },
    { left: '\\frac{\\sin(x+y)}{\\cos x\\cos y}', right: '\\tan x+\\tan y' }
  ];
  var Q4B_TYPES = ['fixed-sum-cos', 'fixed-sum-sin', 'fixed-sine-sum', 'fixed-cosine-sum',
    'sine-sum-difference', 'cosine-difference-sum', 'sine-product', 'cosine-product',
    'tangent-quarter-turn', 'sine-over-cosines'];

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
      [30, 45, 60, 90].forEach(function (degrees) {
        Q1_DEGREE_POOL.push({ radius: radius, degrees: degrees });
      });
        }
      });
    }
    [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]].forEach(function (triple) {
      [[triple[0], triple[1]], [triple[1], triple[0]]].forEach(function (legs) {
        [1, 2, 3, 4].forEach(function (quadrant) {
          Q2_POOL.push({ opposite: legs[0], adjacent: legs[1],
            hypotenuse: triple[2], quadrant: quadrant });
        });
      });
    });
    [1, 5, 7, 11].forEach(function (angle) {
      ['sin', 'cos', 'tan'].forEach(function (fn) {
        if (!(angle === 1 && (fn === 'sin' || fn === 'cos'))) {
          Q4A_POOL.push({ fn: fn, angle: angle });
        }
      });
    });
  }
  buildPools();

  function q1Type(params) { return params.type || 'perimeter-theta'; }
  function q1Theta(params) {
    return q1Type(params) === 'radius-from-degree-arc' ? params.degrees * Math.PI / 180 : params.p / params.q;
  }
  function q1Area(params) {
    if (q1Type(params) === 'radius-from-degree-arc') return params.radius * params.radius * params.degrees / 360;
    return params.radius * params.radius * params.p / (2 * params.q);
  }
  function q1Perimeter(params) { return 2 * params.radius + params.radius * q1Theta(params); }
  function q1ArcCoefficient(params) { return params.radius * params.degrees / 180; }
  function q1AreaText(params) {
    if (q1Type(params) === 'radius-from-degree-arc') {
      return fraction(params.radius * params.radius * params.degrees, 360) + '\\pi';
    }
    return String(q1Area(params));
  }
  function q1AnswerA(params) {
    return q1Type(params) === 'perimeter-theta' || q1Type(params) === 'area-theta' ?
      fraction(params.p, params.q) : String(params.radius);
  }
  function q1AnswerB(params) {
    return q1Type(params) === 'area-theta' ? String(q1Perimeter(params)) : q1AreaText(params);
  }
  function signX(quadrant) { return quadrant === 2 || quadrant === 3 ? -1 : 1; }
  function signY(quadrant) { return quadrant === 3 || quadrant === 4 ? -1 : 1; }
  function q2Tan(params) {
    return fraction(signY(params.quadrant) * signX(params.quadrant) * params.opposite, params.adjacent);
  }
  function q2Sec(params) { return fraction(signX(params.quadrant) * params.hypotenuse, params.adjacent); }
  function q2Cosec(params) { return fraction(signY(params.quadrant) * params.hypotenuse, params.opposite); }
  function q2Ratio(params, fn) {
    var sx = signX(params.quadrant), sy = signY(params.quadrant);
    if (fn === 'sin') return fraction(sy * params.opposite, params.hypotenuse);
    if (fn === 'cos') return fraction(sx * params.adjacent, params.hypotenuse);
    if (fn === 'tan') return q2Tan(params);
    if (fn === 'sec') return q2Sec(params);
    if (fn === 'cosec') return q2Cosec(params);
    return fraction(sx * sy * params.adjacent, params.opposite);
  }
  function q2SideFraction(fn) {
    if (fn === 'sin') return '\\frac{y}{r}';
    if (fn === 'cos') return '\\frac{x}{r}';
    if (fn === 'tan') return '\\frac{y}{x}';
    if (fn === 'sec') return '\\frac{r}{x}';
    if (fn === 'cosec') return '\\frac{r}{y}';
    return '\\frac{x}{y}';
  }
  function q2CoordinateValue(params, variable) {
    var value = variable === 'x' ? signX(params.quadrant) * params.adjacent :
      variable === 'y' ? signY(params.quadrant) * params.opposite : params.hypotenuse;
    return value < 0 ? '-' + Math.abs(value) : String(value);
  }
  function q2RatioNumeratorDenominator(params, fn) {
    var x = signX(params.quadrant) * params.adjacent, y = signY(params.quadrant) * params.opposite;
    if (fn === 'sin') return [y, params.hypotenuse];
    if (fn === 'cos') return [x, params.hypotenuse];
    if (fn === 'tan') return [y, x];
    if (fn === 'sec') return [params.hypotenuse, x];
    if (fn === 'cosec') return [params.hypotenuse, y];
    return [x, y];
  }
  function q2RatioFromSides(params, fn) {
    var values = q2RatioNumeratorDenominator(params, fn);
    return q2FunctionTex(fn) + '\\theta=' + q2SideFraction(fn) + '=' + fraction(values[0], values[1]);
  }
  function q2PythagorasStep(params, known) {
    var x = signX(params.quadrant) * params.adjacent;
    var y = signY(params.quadrant) * params.opposite;
    var xText = q2CoordinateValue(params, 'x'), yText = q2CoordinateValue(params, 'y');
    var xSquared = x < 0 ? '(' + xText + ')^2' : xText + '^2';
    var ySquared = y < 0 ? '(' + yText + ')^2' : yText + '^2';
    var given = '$' + q2FunctionTex(known) + '\\theta=' + q2Ratio(params, known) + '$';
    if (known === 'sin' || known === 'cosec') {
      return '2(a) Given ' + given + ', let $y=' + yText + '$ and $r=' + params.hypotenuse +
        '$. Then $x^2+' + ySquared + '=' + params.hypotenuse + '^2$, so $x=' + xText +
        '$ (Quadrant ' + params.quadrant + ').';
    }
    if (known === 'cos' || known === 'sec') {
      return '2(a) Given ' + given + ', let $x=' + xText + '$ and $r=' + params.hypotenuse +
        '$. Then $y^2+' + xSquared + '=' + params.hypotenuse + '^2$, so $y=' + yText +
        '$ (Quadrant ' + params.quadrant + ').';
    }
    return '2(a) Given ' + given + ', let $x=' + xText + '$ and $y=' + yText +
      '$. By Pythagoras, $r^2=' + xSquared + '+' + ySquared + '=' + params.hypotenuse * params.hypotenuse +
      '$, so $r=' + params.hypotenuse + '$ (Quadrant ' + params.quadrant + ').';
  }
  function q2FunctionSetup(params, fn) {
    return q2FunctionTex(fn) + '\\theta=' + q2SideFraction(fn);
  }
  function q2KnownFunction(params) { return params.knownFn || 'tan'; }
  function q2AskedFunctions(params) {
    if (Array.isArray(params.askedFns)) return params.askedFns;
    return ['sec', 'cosec'];
  }
  function q2FunctionTex(fn) {
    return fn === 'cosec' ? '\\operatorname{cosec}' : '\\' + fn;
  }
  function q2WorkingText(params, fn) {
    var value = q2Ratio(params, fn);
    if (fn === 'sec') return '\\sec\\theta=\\frac{1}{\\cos\\theta}=\\frac{r}{x}=' + value;
    if (fn === 'cosec') return '\\operatorname{cosec}\\theta=\\frac{1}{\\sin\\theta}=\\frac{r}{y}=' + value;
    return q2FunctionTex(fn) + '\\theta=' + q2SideFraction(fn) + '=' + value;
  }
  function q2MethodText(fn) {
    if (fn === 'sec') return '\\sec\\theta=\\frac{1}{\\cos\\theta}';
    if (fn === 'cosec') return '\\operatorname{cosec}\\theta=\\frac{1}{\\sin\\theta}';
    return q2FunctionTex(fn) + '\\theta=' + q2SideFraction(fn);
  }
  function q2FinalText(params, fn) {
    return (fn === 'sec' ? '=\\frac{r}{x}' : fn === 'cosec' ? '=\\frac{r}{y}' : '') +
      '=' + q2Ratio(params, fn);
  }
  function q2AngleRange(params) {
    var bounds = {
      1: ['0^\\circ', '90^\\circ', '0', '\\frac{\\pi}{2}'],
      2: ['90^\\circ', '180^\\circ', '\\frac{\\pi}{2}', '\\pi'],
      3: ['180^\\circ', '270^\\circ', '\\pi', '\\frac{3\\pi}{2}'],
      4: ['270^\\circ', '360^\\circ', '\\frac{3\\pi}{2}', '2\\pi']
    }[params.quadrant];
    return params.angleUnit === 'radians' ? '$' + bounds[2] + '<\\theta<' + bounds[3] + '$' :
      '$' + bounds[0] + '<\\theta<' + bounds[1] + '$';
  }
  function q1ThetaText(params) {
    return q1Type(params) === 'radius-from-degree-arc' ? params.degrees + '^\\circ' :
      fraction(params.p, params.q) + '\\,\\mathrm{rad}';
  }
  function q1QuestionTextA(params) {
    var type = q1Type(params), radius = params.radius;
    if (type === 'area-theta') {
      return 'A sector of a circle has radius $' + radius + '\\,\\mathrm{cm}$ and area $' +
        q1AreaText(params) + '\\,\\mathrm{cm}^2$. Find the angle of the sector in radians.';
    }
    if (type === 'radius-from-theta-perimeter') {
      return 'A sector of a circle has angle $' + q1ThetaText(params) + '$ and perimeter $' +
        q1Perimeter(params) + '\\,\\mathrm{cm}$. Find its radius.';
    }
    if (type === 'radius-from-degree-arc') {
      return 'A sector of a circle has angle $' + q1ThetaText(params) + '$ and arc length $' +
        fraction(params.radius * params.degrees, 180) + '\\pi\\,\\mathrm{cm}$. Find its radius.';
    }
    return 'A sector of a circle has radius $' + radius + '\\,\\mathrm{cm}$ and perimeter $' +
      q1Perimeter(params) + '\\,\\mathrm{cm}$. Find the angle of the sector in radians.';
  }
  function q1QuestionTextB(params) {
    return q1Type(params) === 'area-theta' ? 'Find the perimeter of the sector.' :
      'Find the area of the sector.';
  }
  function q3Rhs(value) {
    if (value === 'P_HALF') return '4';
    if (value === 'N_HALF') return '-4';
    if (value === 'P_SQRT2') return '2\\sqrt{2}';
    if (value === 'N_SQRT2') return '-2\\sqrt{2}';
    if (value === 'P_SQRT3') return '\\frac{4}{\\sqrt{3}}';
    return '-\\frac{4}{\\sqrt{3}}';
  }
  function q3IdentityIndex(q3) {
    if (typeof q3.identity === 'number') return q3.identity;
    return q3.identity === 'plus' ? 1 : 0;
  }
  function q3ValuesForIdentity(identity) {
    if (identity === 4 || identity === 5) return ['P_HALF', 'P_SQRT2', 'P_SQRT3'];
    if (identity === 6 || identity === 7) return ['P_ONE', 'N_ONE', 'P_SQRT3', 'N_SQRT3',
      'P_INV_SQRT3', 'N_INV_SQRT3'];
    return Q3_VALUES;
  }
  function q3RootsFor(q3) {
    var identity = q3IdentityIndex(q3), value = q3.value;
    if (identity === 0 || identity === 1) return Q3_ROOTS[value] || [];
    if (identity === 2 || identity === 3) return Q3_COS_ROOTS[value] || [];
    if (identity === 4) return (Q3_COS_ROOTS['P_' + value.slice(2)] || []).concat(
      Q3_COS_ROOTS['N_' + value.slice(2)] || []).sort(function (a, b) {
        return q3AngleFromTex(a) - q3AngleFromTex(b);
      });
    if (identity === 5) return (Q3_ROOTS['P_' + value.slice(2)] || []).concat(
      Q3_ROOTS['N_' + value.slice(2)] || []);
    if (identity === 6) return Q3_TAN_ROOTS[value] || [];
    return Q3_COT_ROOTS[value] || [];
  }
  function q3AngleFromTex(text) {
    var match = String(text).match(/\\frac\{(\d*)\\pi\}\{(\d+)\}/);
    return match ? Number(match[1] || 1) * Math.PI / Number(match[2]) : 0;
  }
  function q3RhsFor(q3) {
    if (typeof q3.identity === 'string') return q3Rhs(q3.value);
    var identity = q3IdentityIndex(q3), value = q3.value;
    if (identity <= 3) return q3Rhs(value);
    if (identity === 4 || identity === 5) {
      if (value === 'P_HALF') return '8';
      if (value === 'P_SQRT2') return '4';
      return '\\frac{8}{3}';
    }
    return Q3_TAN_TEX[value];
  }
  function q3TargetTex(q3) {
    var identity = q3IdentityIndex(q3), value = q3.value;
    if (identity === 0 || identity === 1) return '\\sin x=' + Q3_SIN_TEX[value];
    if (identity === 2 || identity === 3) return '\\cos x=' + Q3_SIN_TEX[value];
    if (identity === 4) return '\\cos x=\\pm ' + Q3_SIN_TEX[value].replace(/^-/, '');
    if (identity === 5) return '\\sin x=\\pm ' + Q3_SIN_TEX[value].replace(/^-/, '');
    return (identity === 6 ? '\\tan x=' : '\\cot x=') + Q3_TAN_TEX[value];
  }
  function q3DomainValid(identity, angle) {
    var sin = Math.sin(angle), cos = Math.cos(angle), epsilon = 1e-9;
    if (identity === 0) return Math.abs(sin) > epsilon && Math.abs(cos - 1) > epsilon;
    if (identity === 1) return Math.abs(sin) > epsilon && Math.abs(cos + 1) > epsilon;
    if (identity === 2) return Math.abs(cos) > epsilon && Math.abs(1 - sin) > epsilon;
    if (identity === 3) return Math.abs(cos) > epsilon && Math.abs(1 + sin) > epsilon;
    if (identity === 4) return Math.abs(cos) > epsilon;
    if (identity === 5) return Math.abs(sin) > epsilon;
    if (identity === 6) return Math.abs(sin) > epsilon && Math.abs(cos) > epsilon;
    return Math.abs(sin) > epsilon && Math.abs(cos) > epsilon;
  }
  function q3TargetNumber(q3) {
    var identity = q3IdentityIndex(q3), value = q3.value;
    if (identity <= 3) return 2 / Q3_SIN[value];
    if (identity === 4 || identity === 5) return 2 / (Q3_SIN[value] * Q3_SIN[value]);
    return Q3_TAN_VALUES[value];
  }
  function q3ExpressionValue(identity, angle) {
    var sin = Math.sin(angle), cos = Math.cos(angle);
    if (identity === 0) return (1 - cos) / sin + sin / (1 - cos);
    if (identity === 1) return sin / (1 + cos) + (1 + cos) / sin;
    if (identity === 2) return cos / (1 - sin) + (1 - sin) / cos;
    if (identity === 3) return cos / (1 + sin) + (1 + sin) / cos;
    if (identity === 4) return 1 / (1 - sin) + 1 / (1 + sin);
    if (identity === 5) return 1 / (1 - cos) + 1 / (1 + cos);
    if (identity === 6) return (1 / cos - cos) / sin;
    return (1 / sin - sin) / cos;
  }
  function verifyQ3Identity(identity) {
    var samples = [-1.1, -0.37, 0.23, 0.82, 1.31, 2.4];
    return samples.every(function (angle) {
      if (!q3DomainValid(identity, angle)) return false;
      var sin = Math.sin(angle), cos = Math.cos(angle), expected;
      if (identity === 0 || identity === 1) expected = 2 / sin;
      else if (identity === 2 || identity === 3) expected = 2 / cos;
      else if (identity === 4) expected = 2 / (cos * cos);
      else if (identity === 5) expected = 2 / (sin * sin);
      else if (identity === 6) expected = Math.tan(angle);
      else expected = cos / sin;
      return Math.abs(q3ExpressionValue(identity, angle) - expected) < 1e-10;
    });
  }
  function q4aAngleText(angle) {
    return angle + '\\frac{\\pi}{12}';
  }
  function q4aType(params) { return params.type || 'exact-angle'; }
  function q4aFnTex(fn) { return fn === 'sin' ? '\\sin' : fn === 'cos' ? '\\cos' : '\\tan'; }
  function q4aFunction(params) {
    if (params.fn) return params.fn;
    return q4aType(params).split('-')[0];
  }
  function q4aIsAddition(params) { return q4aType(params).indexOf('addition') >= 0; }
  function q4aCombinedDegrees(params) {
    return params.firstDegrees + (q4aIsAddition(params) ? 1 : -1) * params.secondDegrees;
  }
  function q4aExactParts(angle) {
    return {
      1: { firstDegrees: 45, secondDegrees: 30, addition: false,
        firstLabel: '\\frac{\\pi}{4}', secondLabel: '\\frac{\\pi}{6}' },
      5: { firstDegrees: 45, secondDegrees: 30, addition: true,
        firstLabel: '\\frac{\\pi}{4}', secondLabel: '\\frac{\\pi}{6}' },
      7: { firstDegrees: 60, secondDegrees: 45, addition: true,
        firstLabel: '\\frac{\\pi}{3}', secondLabel: '\\frac{\\pi}{4}' },
      11: { firstDegrees: 135, secondDegrees: 30, addition: true,
        firstLabel: '\\frac{3\\pi}{4}', secondLabel: '\\frac{\\pi}{6}' }
    }[angle];
  }
  function q4aTrigValue(fn, degrees) {
    var key = String(degrees);
    return Q4A_STANDARD_TEX[fn] && Q4A_STANDARD_TEX[fn][key];
  }
  function q4aExpression(params) {
    var type = q4aType(params), fn = q4aFunction(params), a = params.firstDegrees, b = params.secondDegrees;
    var aText = a + '^\\circ', bText = b + '^\\circ', plus = q4aIsAddition(params);
    if (fn === 'sin') return '\\sin' + aText + '\\cos' + bText + (plus ? '+' : '-') +
      '\\cos' + aText + '\\sin' + bText;
    if (fn === 'cos') return '\\cos' + aText + '\\cos' + bText + (plus ? '-' : '+') +
      '\\sin' + aText + '\\sin' + bText;
    return '\\frac{\\tan' + aText + (plus ? '+' : '-') + '\\tan' + bText +
      '}{1' + (plus ? '-' : '+') + '\\tan' + aText + '\\tan' + bText + '}';
  }
  function q4aTargetExpression(fn, degrees) {
    return q4aFnTex(fn) + (degrees < 0 ? '(' + degrees + '^\\circ)' : degrees + '^\\circ');
  }
  function q4aCompoundExpression(fn, firstLabel, secondLabel, addition) {
    var sign = addition ? '+' : '-', oppositeSign = addition ? '-' : '+';
    if (fn === 'sin') return '\\sin\\left(' + firstLabel + sign + secondLabel + '\\right)=\\sin' +
      firstLabel + '\\cos' + secondLabel + sign + '\\cos' + firstLabel + '\\sin' + secondLabel;
    if (fn === 'cos') return '\\cos\\left(' + firstLabel + sign + secondLabel + '\\right)=\\cos' +
      firstLabel + '\\cos' + secondLabel + oppositeSign + '\\sin' + firstLabel + '\\sin' + secondLabel;
    return '\\tan\\left(' + firstLabel + sign + secondLabel + '\\right)=\\frac{\\tan' + firstLabel +
      sign + '\\tan' + secondLabel + '}{1' + oppositeSign + '\\tan' + firstLabel + '\\tan' + secondLabel + '}';
  }
  function q4aValue(params) {
    var type = q4aType(params);
    if (type !== 'exact-angle') return q4aTrigValue(q4aFunction(params), q4aCombinedDegrees(params));
    return Q4A_EXACT[params.fn + params.angle];
  }
  function q4aNumber(params) {
    var type = q4aType(params);
    if (type !== 'exact-angle') return Math[q4aFunction(params)](q4aCombinedDegrees(params) * Math.PI / 180);
    var radians = params.angle * Math.PI / 12;
    return params.fn === 'sin' ? Math.sin(radians) : params.fn === 'cos' ? Math.cos(radians) : Math.tan(radians);
  }
  function q4aCombo(params) {
    var type = q4aType(params);
    if (type !== 'exact-angle') return type + ':' + params.firstDegrees + ':' + params.secondDegrees;
    return type + ':' + params.fn + ':' + params.angle;
  }
  function q4aQuestion(params) {
    var type = q4aType(params);
    if (type !== 'exact-angle') return 'Find the exact value of $' + q4aExpression(params) + '$.';
    return 'Find the exact value of $' + q4aFnTex(params.fn) + '\\left(' + pi12(params.angle) + '\\right)$. ' +
      '(Hint: $' + hintFor(params.angle) + '$.)';
  }
  function answersFor(params) {
    var q2Asked = q2AskedFunctions(params.q2);
    var q3Identity = q3IdentityIndex(params.q3);
    return {
      q1a: q1AnswerA(params.q1), q1b: q1AnswerB(params.q1),
      q2a: q2Ratio(params.q2, q2Asked[0]), q2b: q2Ratio(params.q2, q2Asked[1]),
      q3a: Q3_IDENTITY_TEXT[q3Identity].right, q3b: q3RootsFor(params.q3).join('\\;\\text{or}\\;'),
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
    var q1Types = ['perimeter-theta', 'area-theta', 'radius-from-theta-perimeter', 'radius-from-degree-arc'];
    var q1TypeValue = q1Types[(version - 2) % q1Types.length];
    var q1Pool = q1TypeValue === 'radius-from-degree-arc' ? Q1_DEGREE_POOL : Q1_POOL;
    var q1 = choose(q1Pool, version, 'q1', function (rawCandidate) {
      var candidate = Object.assign({ type: q1TypeValue }, rawCandidate);
      var candidateAnswers = { q1a: q1AnswerA(candidate), q1b: q1AnswerB(candidate) };
      return notRepeated('q1a', candidateAnswers.q1a, previous) &&
        notRepeated('q1b', candidateAnswers.q1b, previous);
    });
    q1.type = q1TypeValue;
    var knownFunctions = ['sin', 'cos', 'tan', 'sec', 'cosec', 'cot'];
    var knownFn = knownFunctions[(version - 2) % knownFunctions.length];
    var askedFns = [knownFunctions[(knownFunctions.indexOf(knownFn) + 1) % knownFunctions.length],
      knownFunctions[(knownFunctions.indexOf(knownFn) + 2) % knownFunctions.length]];
    var quadrantPosition = (version - 2) % 7;
    var targetQuadrant = quadrantPosition === 6 ? 1 : [2, 3, 4][quadrantPosition % 3];
    var q2Candidates = Q2_POOL.filter(function (candidate) { return candidate.quadrant === targetQuadrant; });
    var q2 = choose(q2Candidates, version, 'q2', function (rawCandidate) {
      var candidate = Object.assign({}, rawCandidate, { knownFn: knownFn, askedFns: askedFns,
        angleUnit: version % 2 === 0 ? 'degrees' : 'radians' });
      var candidateAnswers = { q2a: q2Ratio(candidate, askedFns[0]), q2b: q2Ratio(candidate, askedFns[1]) };
      return notRepeated('q2a', candidateAnswers.q2a, previous) &&
        notRepeated('q2b', candidateAnswers.q2b, previous);
    });
    q2.knownFn = knownFn;
    q2.askedFns = askedFns;
    q2.angleUnit = version % 2 === 0 ? 'degrees' : 'radians';
    var q3Identity = (version - 2) % Q3_IDENTITY_TEXT.length;
    var q3 = { identity: q3Identity };
    q3.value = choose(q3ValuesForIdentity(q3Identity), version, 'q3b', function (value) {
      return notRepeated('q3b', q3RootsFor({ identity: q3Identity, value: value }).join('\\;\\text{or}\\;'), previous);
    });
    var q4aTypes = ['sin-addition', 'sin-difference', 'cos-addition', 'cos-difference',
      'tan-addition', 'tan-difference'];
    var q4aOffset = version - 2, q4aExact = q4aOffset % 4 === 0;
    var q4aReverseIndex = q4aOffset - Math.floor(q4aOffset / 4) - 1;
    var q4aTypeValue = q4aExact ? 'exact-angle' : q4aTypes[q4aReverseIndex % q4aTypes.length];
    var q4aPoolIndex = q4aExact ? Math.floor(q4aOffset / 4) : Math.floor(q4aReverseIndex / q4aTypes.length);
    var q4a = q4aTypeValue === 'exact-angle' ? Object.assign({}, Q4A_POOL[q4aPoolIndex], { type: q4aTypeValue }) :
      { type: q4aTypeValue, firstDegrees: Q4A_REVERSE_POOLS[q4aTypeValue][q4aPoolIndex][0],
        secondDegrees: Q4A_REVERSE_POOLS[q4aTypeValue][q4aPoolIndex][1] };
    var q4bIdentity = (version - 2) % Q4B_IDENTITIES.length;
    var q4b = { identity: q4bIdentity };
    return { q1: q1, q2: q2, q3: q3, q4a: q4a, q4b: q4b,
      variationTypes: { q1: q1TypeValue, q2: knownFn, q3: Q3_IDENTITY_TEXT[q3Identity].type,
        q4a: q4aTypeValue, q4b: Q4B_TYPES[q4bIdentity] } };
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
    var q2 = params.q2, asked = q2AskedFunctions(q2);
    var identity = Q3_IDENTITY_TEXT[q3IdentityIndex(params.q3)];
    var q4a = params.q4a;
    var q4b = Q4B_TEXT[params.q4b.identity];
    return {
      q1a: q1QuestionTextA(params.q1),
      q1b: q1QuestionTextB(params.q1),
      q2a: 'Given that $' + q2FunctionTex(q2KnownFunction(q2)) + '\\theta=' +
        q2Ratio(q2, q2KnownFunction(q2)) + '$ and ' + q2AngleRange(q2) +
        ', find, without using a calculator, the exact value of $' + q2FunctionTex(asked[0]) + '\\theta$.',
      q2b: 'Hence, find the exact value of $' + q2FunctionTex(asked[1]) + '\\theta$.',
      q3a: 'Prove that $' + identity.left + '\\equiv ' + identity.right + '$.',
      q3b: 'Hence, solve $' + identity.left + '=' + q3RhsFor(params.q3) +
        '$ for $0\\leq x<2\\pi$.',
      q4a: q4aQuestion(q4a),
      q4b: 'Prove that $' + q4b.left + '\\equiv ' + q4b.right + '$.'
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
  function q1ProofSteps(params) {
    var q = params.q1, type = q1Type(q), theta = fraction(q.p, q.q), area = q1AreaText(q),
      arcLength = q1Perimeter(q) - 2 * q.radius,
      areaFormula = '$\\text{Area}=\\pi r^2\\left(\\frac{\\theta}{2\\pi}\\right)$',
      arcPiCoefficient = fraction(q.radius * q.degrees, 180),
      arcPiTerm = (arcPiCoefficient === '1' ? '' : arcPiCoefficient === '-1' ? '-' : arcPiCoefficient) + '\\pi';
    if (type === 'perimeter-theta') return [
      markingStep('1', '1(a)　Arc length = perimeter − 2r = ' + q1Perimeter(q) + ' − 2(' +
        q.radius + ') = $' + arcLength + '$', '(1M)', 'arc length'),
      markingStep('1', '　　　$\\frac{\\theta}{2\\pi}(2\\pi r)=' + arcLength + '$'),
      markingStep('1', '　　　$\\theta=' + theta + '\\,\\mathrm{rad}$ //', '(1A)'),
      markingStep('1', '1(b)　' + areaFormula, '(1M)', 'sector-area formula'),
      markingStep('1', '　　　$=\\pi(' + q.radius + ')^2\\left(\\frac{' + theta + '}{2\\pi}\\right)=' +
        area + '\\,\\mathrm{cm}^2$ //', '(1A)')
    ];
    if (type === 'area-theta') return [
      markingStep('1', '1(a)　' + areaFormula, '(1M)', 'sector-area formula'),
      markingStep('1', '　　　$\\pi(' + q.radius + ')^2\\left(\\frac{\\theta}{2\\pi}\\right)=' + area + '$'),
      markingStep('1', '　　　$\\theta=' + theta + '\\,\\mathrm{rad}$ //', '(1A)'),
      markingStep('1', '1(b)　$\\text{Perimeter}=2r+r\\theta$', '(1M)', 'perimeter formula'),
      markingStep('1', '　　　$=2(' + q.radius + ')+' + q.radius + '(' + theta + ')=' +
        q1Perimeter(q) + '\\,\\mathrm{cm}$ //', '(1A)')
    ];
    if (type === 'radius-from-theta-perimeter') return [
      markingStep('1', '1(a)　$2r+r\\theta=\\text{perimeter}$'),
      markingStep('1', '　　　$r(2+' + theta + ')=' +
        q1Perimeter(q) + '$', '(1M)', 'perimeter formula'),
      markingStep('1', '　　　$\\therefore\\ r=' + q.radius + '\\,\\mathrm{cm}$ //', '(1A)'),
      markingStep('1', '1(b)　' + areaFormula, '(1M)', 'sector-area formula'),
      markingStep('1', '　　　$=\\pi(' + q.radius + ')^2\\left(\\frac{' + theta + '}{2\\pi}\\right)=' +
        area + '\\,\\mathrm{cm}^2$ //', '(1A)')
    ];
    return [
      markingStep('1', '1(a)　$\\theta=' + q.degrees + '^\\circ=\\frac{' + q.degrees + '\\pi}{180}$'),
      markingStep('1', '　　　$r\\left(\\frac{' + q.degrees + '\\pi}{180}\\right)=' +
        arcPiTerm + '$', '(1M)', 'arc length'),
      markingStep('1', '　　　$\\therefore\\ r=' + q.radius + '\\,\\mathrm{cm}$ //', '(1A)'),
      markingStep('1', '1(b)　' + areaFormula, '(1M)', 'sector-area formula'),
      markingStep('1', '　　　$=\\pi(' + q.radius + ')^2\\left(\\frac{\\frac{' + q.degrees +
        '\\pi}{180}}{2\\pi}\\right)=' + area + '\\,\\mathrm{cm}^2$ //', '(1A)')
    ];
  }
  function q2ProofSteps(params) {
    var q = params.q2, asked = q2AskedFunctions(q), x = signX(q.quadrant) * q.adjacent,
      y = signY(q.quadrant) * q.opposite, xText = q2CoordinateValue(q, 'x'),
      yText = q2CoordinateValue(q, 'y'), xSquared = x < 0 ? '(' + xText + ')^2' : xText + '^2',
      ySquared = y < 0 ? '(' + yText + ')^2' : yText + '^2';
    return [
      markingStep('2', '2(a)　From the figure, $P(x,y)=(' + xText + ',' + yText + ')$.', '', ''),
      markingStep('2', '　　　$PO=\\sqrt{x^2+y^2}=\\sqrt{' + xSquared + '+' + ySquared + '}=' + q.hypotenuse + '$', '(1M)', 'find PO'),
      markingStep('2', '　　　$' + q2WorkingText(q, asked[0]) + '$ //', '(1A)'),
      markingStep('2', '2(b)　$' + q2MethodText(asked[1]) + '$', '(1M)', 'trigonometric ratio'),
      markingStep('2', '　　　$' + q2FinalText(q, asked[1]) + '$ //', '(1A)')
    ];
  }
  function q3Proof(params) {
    var identityIndex = q3IdentityIndex(params.q3), identity = Q3_IDENTITY_TEXT[identityIndex], proofLines;
    if (typeof params.q3.identity === 'number') {
      proofLines = [
        ['\\frac{(1-\\cos x)^2+\\sin^2x}{\\sin x(1-\\cos x)}', '\\frac{2(1-\\cos x)}{\\sin x(1-\\cos x)}=\\frac{2}{\\sin x}', '2\\operatorname{cosec} x'],
        ['\\frac{\\sin^2x+(1+\\cos x)^2}{\\sin x(1+\\cos x)}', '\\frac{2(1+\\cos x)}{\\sin x(1+\\cos x)}=\\frac{2}{\\sin x}', '2\\operatorname{cosec} x'],
        ['\\frac{\\cos^2x+(1-\\sin x)^2}{\\cos x(1-\\sin x)}', '\\frac{2(1-\\sin x)}{\\cos x(1-\\sin x)}=\\frac{2}{\\cos x}', '2\\sec x'],
        ['\\frac{\\cos^2x+(1+\\sin x)^2}{\\cos x(1+\\sin x)}', '\\frac{2(1+\\sin x)}{\\cos x(1+\\sin x)}=\\frac{2}{\\cos x}', '2\\sec x'],
        ['\\frac{(1+\\sin x)+(1-\\sin x)}{(1-\\sin x)(1+\\sin x)}', '\\frac{2}{1-\\sin^2x}=\\frac{2}{\\cos^2x}', '2\\sec^2 x'],
        ['\\frac{(1+\\cos x)+(1-\\cos x)}{(1-\\cos x)(1+\\cos x)}', '\\frac{2}{1-\\cos^2x}=\\frac{2}{\\sin^2x}', '2\\operatorname{cosec}^2 x'],
        ['\\frac{\\frac{1}{\\cos x}-\\cos x}{\\sin x}', '\\frac{1-\\cos^2x}{\\sin x\\cos x}=\\frac{\\sin^2x}{\\sin x\\cos x}', '\\tan x'],
        ['\\frac{\\frac{1}{\\sin x}-\\sin x}{\\cos x}', '\\frac{1-\\sin^2x}{\\sin x\\cos x}=\\frac{\\cos^2x}{\\sin x\\cos x}', '\\cot x']
      ][identityIndex];
    } else {
      proofLines = params.q3.identity === 'minus' ?
        ['\\frac{(1-\\cos x)^2+\\sin^2x}{\\sin x(1-\\cos x)}', '\\frac{2(1-\\cos x)}{\\sin x(1-\\cos x)}=\\frac{2}{\\sin x}', '2\\operatorname{cosec} x'] :
        ['\\frac{\\sin^2x+(1+\\cos x)^2}{\\sin x(1+\\cos x)}', '\\frac{2(1+\\cos x)}{\\sin x(1+\\cos x)}=\\frac{2}{\\sin x}', '2\\operatorname{cosec} x'];
    }
    return [
      markingStep('3', '3(a)　L.H.S. $=' + identity.left + '$'),
      markingStep('3', '　　　$=' + proofLines[0] + '$', '(1M)', 'common denominator'),
      markingStep('3', '　　　$=' + proofLines[1] + '$', '(1M)', 'simplify numerator'),
      markingStep('3', '　　　$=' + proofLines[2] + '=\\text{R.H.S.}$'),
      markingStep('3', '　　　$\\therefore\\ ' + identity.left + '\\equiv ' + identity.right + '$ //', '(1A)')
    ];
  }
  function q3ReferenceAngle(roots) {
    var angle = q3AngleFromTex(roots[0]) % Math.PI;
    if (angle > Math.PI / 2) angle = Math.PI - angle;
    var candidates = [
      { value: Math.PI / 6, tex: '\\frac{\\pi}{6}' },
      { value: Math.PI / 4, tex: '\\frac{\\pi}{4}' },
      { value: Math.PI / 3, tex: '\\frac{\\pi}{3}' }
    ];
    return candidates.reduce(function (best, candidate) {
      return Math.abs(candidate.value - angle) < Math.abs(best.value - angle) ? candidate : best;
    }).tex;
  }
  function q3BasicAngleNote(params, roots) {
    var target = q3TargetTex(params.q3), fnMatch = target.match(/^\\(sin|cos|tan|cot)/),
      fn = fnMatch ? '\\' + fnMatch[1] : '\\sin', angle = q3ReferenceAngle(roots),
      values = {
        '\\sin': { '\\frac{\\pi}{6}': '\\frac12', '\\frac{\\pi}{4}': '\\frac{\\sqrt2}{2}', '\\frac{\\pi}{3}': '\\frac{\\sqrt3}{2}' },
        '\\cos': { '\\frac{\\pi}{6}': '\\frac{\\sqrt3}{2}', '\\frac{\\pi}{4}': '\\frac{\\sqrt2}{2}', '\\frac{\\pi}{3}': '\\frac12' },
        '\\tan': { '\\frac{\\pi}{6}': '\\frac{\\sqrt3}{3}', '\\frac{\\pi}{4}': '1', '\\frac{\\pi}{3}': '\\sqrt3' },
        '\\cot': { '\\frac{\\pi}{6}': '\\sqrt3', '\\frac{\\pi}{4}': '1', '\\frac{\\pi}{3}': '\\frac{\\sqrt3}{3}' }
      };
    return 'Basic angle: $' + fn + '\\alpha=' + values[fn][angle] + ',\\quad \\alpha=' + angle + '$';
  }
  function q3Solve(params) {
    var identityIndex = q3IdentityIndex(params.q3), identity = Q3_IDENTITY_TEXT[identityIndex],
      candidateRoots = q3RootsFor(params.q3), validRoots = candidateRoots.filter(function (root) {
        return q3DomainValid(identityIndex, q3AngleFromTex(root));
      }), rejectedRoots = candidateRoots.filter(function (root) { return validRoots.indexOf(root) < 0; }),
      rhs = q3RhsFor(params.q3), restrictions = [
        '$\\sin x\\ne0$ and $1-\\cos x\\ne0$', '$\\sin x\\ne0$ and $1+\\cos x\\ne0$',
        '$\\cos x\\ne0$ and $1-\\sin x\\ne0$', '$\\cos x\\ne0$ and $1+\\sin x\\ne0$',
        '$\\cos x\\ne0$', '$\\sin x\\ne0$', '$\\sin x\\ne0$ and $\\cos x\\ne0$',
        '$\\sin x\\ne0$ and $\\cos x\\ne0$'
      ][identityIndex];
    var restrictionText = restrictions.replace(/\$/g, '').replace(/ and /g, ',\\quad ');
    var steps = [
      markingStep('3', '3(b)　$' + identity.left + '=' + rhs + '$'),
      markingStep('3', '　　　$' + identity.right + '=' + rhs + '$', '(1M)', '(a) result')
    ];
    if (q3TargetTex(params.q3) !== identity.right + '=' + rhs) {
      steps.push(markingStep('3', '　　　$' + q3TargetTex(params.q3) + '$'));
    }
    steps.push(markingStep('3', q3BasicAngleNote(params, validRoots), '', '', { note: true }));
    steps.push(
      markingStep('3', '　　　$0\\leq x<2\\pi,\\quad x=' + candidateRoots.join('\\;\\text{or}\\;') + '$' +
        (rejectedRoots.length ? ',\\quad ' + restrictionText : ''), '(1M)', 'solve the trigonometric equation'),
      markingStep('3', '　　　$\\therefore\\ x=' + validRoots.join('\\;\\text{or}\\;') + '$ //', '(1A)')
    );
    return steps;
  }
  function q4bProof(identityIndex) {
    var identity = Q4B_TEXT[identityIndex], formulaLines = {
      0: ['(\\sin x\\cos\\frac{\\pi}{3}+\\cos x\\sin\\frac{\\pi}{3})+(\\cos x\\cos\\frac{\\pi}{6}-\\sin x\\sin\\frac{\\pi}{6})',
        '(\\frac12\\sin x+\\frac{\\sqrt3}{2}\\cos x)+(\\frac{\\sqrt3}{2}\\cos x-\\frac12\\sin x)', '\\sqrt3\\cos x'],
      1: ['(\\cos x\\cos\\frac{\\pi}{3}+\\sin x\\sin\\frac{\\pi}{3})+(\\sin x\\cos\\frac{\\pi}{6}-\\cos x\\sin\\frac{\\pi}{6})',
        '(\\frac12\\cos x+\\frac{\\sqrt3}{2}\\sin x)+(\\frac{\\sqrt3}{2}\\sin x-\\frac12\\cos x)', '\\sqrt3\\sin x'],
      2: ['(\\sin x\\cos\\frac{\\pi}{6}+\\cos x\\sin\\frac{\\pi}{6})+(\\sin x\\cos\\frac{\\pi}{6}-\\cos x\\sin\\frac{\\pi}{6})',
        '(\\frac{\\sqrt3}{2}\\sin x+\\frac12\\cos x)+(\\frac{\\sqrt3}{2}\\sin x-\\frac12\\cos x)', '\\sqrt3\\sin x'],
      3: ['(\\cos x\\cos\\frac{\\pi}{3}-\\sin x\\sin\\frac{\\pi}{3})+(\\cos x\\cos\\frac{\\pi}{3}+\\sin x\\sin\\frac{\\pi}{3})',
        '(\\frac12\\cos x-\\frac{\\sqrt3}{2}\\sin x)+(\\frac12\\cos x+\\frac{\\sqrt3}{2}\\sin x)', '\\cos x'],
      4: ['(\\sin x\\cos y+\\cos x\\sin y)+(\\sin x\\cos y-\\cos x\\sin y)',
        '2\\sin x\\cos y', '2\\sin x\\cos y'],
      5: ['(\\cos x\\cos y+\\sin x\\sin y)-(\\cos x\\cos y-\\sin x\\sin y)',
        '2\\sin x\\sin y', '2\\sin x\\sin y'],
      6: ['(\\sin x\\cos y+\\cos x\\sin y)(\\sin x\\cos y-\\cos x\\sin y)',
        '\\sin^2x\\cos^2y-\\cos^2x\\sin^2y', '\\sin^2x-\\sin^2y'],
      7: ['(\\cos x\\cos y-\\sin x\\sin y)(\\cos x\\cos y+\\sin x\\sin y)',
        '\\cos^2x\\cos^2y-\\sin^2x\\sin^2y', '\\cos^2x-\\sin^2y'],
      8: ['\\frac{\\tan x+\\tan(\\frac{\\pi}{4})}{1-\\tan x\\tan(\\frac{\\pi}{4})}',
        '\\frac{\\tan x+1}{1-\\tan x}', '\\frac{1+\\tan x}{1-\\tan x}'],
      9: ['\\frac{\\sin x\\cos y+\\cos x\\sin y}{\\cos x\\cos y}',
        '\\frac{\\sin x}{\\cos x}+\\frac{\\sin y}{\\cos y}', '\\tan x+\\tan y']
    }[identityIndex];
    var secondCriterion = identityIndex <= 3 ? 'exact value' :
      identityIndex === 8 ? 'exact value' : identityIndex === 6 || identityIndex === 7 ?
        'simplify products' : 'simplify';
    var steps = [
      markingStep('4', '4(b)　L.H.S. $=' + identity.left + '$'),
      markingStep('4', '　　　$=' + formulaLines[0] + '$', '(1M)', 'formula')
    ];
    if (identityIndex >= 4 && identityIndex !== 8) {
      var simplified = formulaLines[1] + (formulaLines[1] === formulaLines[2] ? '' : '=' + formulaLines[2]);
      steps.push(markingStep('4', '　　　$=' + simplified + '=\\text{R.H.S.}$', '(1M)', secondCriterion));
    } else {
      steps.push(markingStep('4', '　　　$=' + formulaLines[1] + '$', '(1M)', secondCriterion));
      steps.push(markingStep('4', '　　　$=' + formulaLines[2] + '=\\text{R.H.S.}$'));
    }
    steps.push(markingStep('4', '　　　$\\therefore\\ ' + identity.left + '\\equiv ' + identity.right + '$ //', '(1A)'));
    return steps;
  }
  function q4aProofSteps(params) {
    var type = q4aType(params), fn = q4aFunction(params), parts = type === 'exact-angle' ?
      q4aExactParts(params.angle) : { firstDegrees: params.firstDegrees, secondDegrees: params.secondDegrees,
        addition: q4aIsAddition(params), firstLabel: params.firstDegrees + '^\\circ', secondLabel: params.secondDegrees + '^\\circ' },
      target = type === 'exact-angle' ? q4aFnTex(fn) + '\\left(' + pi12(params.angle) + '\\right)' :
        q4aTargetExpression(fn, q4aCombinedDegrees(params)),
      compound = q4aCompoundExpression(fn, parts.firstLabel, parts.secondLabel, parts.addition),
      substituted = type === 'exact-angle' ? q4aExpandedSubstitution(fn, parts.firstDegrees,
        parts.secondDegrees, parts.addition) : q4aExpression(params);
    if (type !== 'exact-angle') {
      var reverseCompoundAngle = q4aFnTex(fn) + '\\left(' + parts.firstDegrees + '^\\circ' +
        (parts.addition ? '+' : '-') + parts.secondDegrees + '^\\circ\\right)';
      return [
        markingStep('4', '4(a)　$' + q4aExpression(params) + '=' + reverseCompoundAngle + '$', '(1M)', 'formula'),
        markingStep('4', '　　　$=' + q4aTargetExpression(fn, q4aCombinedDegrees(params)) + '$', '(1M)', 'compound angle'),
        markingStep('4', '　　　$=' + q4aValue(params) + '$ //', '(1A)')
      ];
    }
    var exactTarget = q4aFnTex(fn) + '\\left(' + pi12(params.angle) + '\\right)',
      exactCompound = q4aFnTex(fn) + '\\left(' + parts.firstLabel +
        (parts.addition ? '+' : '-') + parts.secondLabel + '\\right)';
    if (fn === 'tan') {
      var tangentSimplification = {
        1: ['\\frac{\\sqrt3-1}{\\sqrt3+1}', '\\frac{(\\sqrt3-1)^2}{2}'],
        5: ['\\frac{\\sqrt3+1}{\\sqrt3-1}', '\\frac{(\\sqrt3+1)^2}{2}'],
        7: ['-\\frac{\\sqrt3+1}{\\sqrt3-1}', '-\\frac{(\\sqrt3+1)^2}{2}'],
        11: ['\\frac{1-\\sqrt3}{\\sqrt3+1}', '-\\frac{(\\sqrt3-1)^2}{2}']
      }[params.angle];
      return [
        markingStep('4', '4(a)　$' + exactTarget + '=' + exactCompound + '$'),
        markingStep('4', '　　　$=' + compound.split('=')[1] + '$', '(1M)', 'formula'),
        markingStep('4', '　　　$=' + substituted + '$', '(1M)', 'exact value'),
        markingStep('4', '　　　$=' + tangentSimplification[0] + '=' + tangentSimplification[1] + '$'),
        markingStep('4', '　　　$= ' + q4aValue(params) + '$ //', '(1A)')
      ];
    }
    return [
      markingStep('4', '4(a)　$' + exactTarget + '=' + exactCompound + '$'),
      markingStep('4', '　　　$=' + compound.split('=')[1] + '$', '(1M)', 'formula'),
      markingStep('4', '　　　$=' + substituted + '$', '(1M)', 'exact value'),
      markingStep('4', '　　　$=' + q4aValue(params) + '$ //', '(1A)')
    ];
  }
  function q4aExpandedSubstitution(fn, firstDegrees, secondDegrees, addition) {
    var first = q4aTrigValue(fn, firstDegrees), second = q4aTrigValue(fn, secondDegrees),
      firstSin = q4aTrigValue('sin', firstDegrees), firstCos = q4aTrigValue('cos', firstDegrees),
      secondSin = q4aTrigValue('sin', secondDegrees), secondCos = q4aTrigValue('cos', secondDegrees),
      plus = addition ? '+' : '-', opposite = addition ? '-' : '+';
    if (fn === 'sin') return q4aCombineTerms(q4aProductTex(firstSin, secondCos),
      q4aProductTex(firstCos, secondSin), plus);
    if (fn === 'cos') return q4aCombineTerms(q4aProductTex(firstCos, secondCos),
      q4aProductTex(firstSin, secondSin), opposite);
    return '\\frac{(' + first + ')' + plus + '(' + second + ')}{1' + opposite +
      '(' + first + ')\\cdot(' + second + ')}';
  }
  function q4aProductTex(left, right) {
    var leftNegative = left.charAt(0) === '-', rightNegative = right.charAt(0) === '-';
    var leftMagnitude = leftNegative ? left.slice(1) : left;
    var rightMagnitude = rightNegative ? right.slice(1) : right;
    return leftNegative !== rightNegative ? '-' + leftMagnitude + '\\cdot' + rightMagnitude :
      leftMagnitude + '\\cdot' + rightMagnitude;
  }
  function q4aCombineTerms(left, right, operation) {
    var leftNegative = left.charAt(0) === '-', rightNegative = right.charAt(0) === '-',
      rightIsNegative = rightNegative !== (operation === '-');
    return left + (rightIsNegative ? '-' : '+') + (rightNegative ? right.slice(1) : right);
  }
  function answerSteps(params) {
    return q1ProofSteps(params).concat(q2ProofSteps(params), q3Proof(params), q3Solve(params),
      q4aProofSteps(params.q4a), q4bProof(params.q4b.identity));
  }
  function pagesFor(params, questions) {
    function blankCmForMarks(marks) {
      return Number(marks) > 0 ? Math.round(Number(marks) * 14) / 10 : 0;
    }
    function q(number, label, key, marks, lines) {
      return { kind: 'question', number: String(number), subquestionLabel: label,
        text: questions[key], marks: marks, answerLineCount: lines || 2,
        blankCm: blankCmForMarks(marks) };
    }
    function sub(label, key, marks, lines) {
      return { kind: 'subquestion', label: label, alignWithQuestion: true,
        text: questions[key], marks: marks, answerLineCount: lines || 2,
        blankCm: blankCmForMarks(marks) };
    }
    var first = [q(1, 'a', 'q1a', MARKS['1a'], 2), sub('b', 'q1b', MARKS['1b'], 2),
      { kind: 'spacer', cm: 0.6 }, q(2, 'a', 'q2a', MARKS['2a'], 2), sub('b', 'q2b', MARKS['2b'], 2)];
    var second = [q(3, 'a', 'q3a', MARKS['3a'], 3), sub('b', 'q3b', MARKS['3b'], 3),
      { kind: 'spacer', cm: 0.5 }, q(4, 'a', 'q4a', MARKS['4a'], 3), sub('b', 'q4b', MARKS['4b'], 3)];
    return [{ withStudentInfo: true, blocks: first }, { withStudentInfo: false, blocks: second }];
  }
  function validateParams(params, version) {
    var errors = [];
    var theta = q1Theta(params.q1), perimeter = q1Perimeter(params.q1), q1Kind = q1Type(params.q1);
    var area = q1Area(params.q1);
    var validQ1Base = Number.isInteger(params.q1.radius) && params.q1.radius >= 3 && params.q1.radius <= 9;
    if (q1Kind === 'radius-from-degree-arc') {
      if (!validQ1Base || [30, 45, 60, 90].indexOf(params.q1.degrees) < 0 ||
          !(theta > 0 && theta < Math.PI) || Math.abs(params.q1.radius * theta -
            (params.q1.radius * params.q1.degrees * Math.PI / 180)) > 1e-10) errors.push('q1-degree-angle-arc');
    } else if (!validQ1Base || !Number.isInteger(params.q1.p) || !Number.isInteger(params.q1.q) ||
        params.q1.p <= 0 || params.q1.q < 2 || params.q1.q > 5 ||
        [2, 3, 4, 5].indexOf(params.q1.q) < 0 || !(theta > 0.5 && theta < 3) ||
        !Number.isInteger(perimeter) || !Number.isInteger(area)) errors.push('q1-range-integrality');
    if (params.q2.hypotenuse * params.q2.hypotenuse !==
        params.q2.opposite * params.q2.opposite + params.q2.adjacent * params.q2.adjacent ||
        Q2_POOL.every(function (candidate) {
          return candidate.opposite !== params.q2.opposite || candidate.adjacent !== params.q2.adjacent ||
            candidate.hypotenuse !== params.q2.hypotenuse;
        }) ||
        [1, 2, 3, 4].indexOf(params.q2.quadrant) < 0) errors.push('q2-pythagorean-quadrant');
    if (params.q2.knownFn && (['sin', 'cos', 'tan', 'sec', 'cosec', 'cot'].indexOf(params.q2.knownFn) < 0 ||
        !Array.isArray(params.q2.askedFns) || params.q2.askedFns.length !== 2 ||
        params.q2.askedFns.indexOf(params.q2.knownFn) >= 0 ||
        params.q2.askedFns.some(function (fn) { return ['sin', 'cos', 'tan', 'sec', 'cosec', 'cot'].indexOf(fn) < 0; }) ||
        ['degrees', 'radians'].indexOf(params.q2.angleUnit) < 0 || !q2Ratio(params.q2, params.q2.knownFn))) {
      errors.push('q2-function-variant');
    }
    if (Math.abs(Math.tan(Math.atan2(signY(params.q2.quadrant) * params.q2.opposite,
        signX(params.q2.quadrant) * params.q2.adjacent)) -
        signY(params.q2.quadrant) * signX(params.q2.quadrant) * params.q2.opposite / params.q2.adjacent) > 1e-10) {
      errors.push('q2-tangent-sign');
    }
    var q3IdentityIndexValue = q3IdentityIndex(params.q3), q3Roots = q3RootsFor(params.q3);
    if (q3IdentityIndexValue < 0 || q3IdentityIndexValue >= Q3_IDENTITY_TEXT.length ||
        !q3Roots.length || !verifyQ3Identity(q3IdentityIndexValue)) errors.push('q3-identity-pool');
    else {
      var targetNumber = q3TargetNumber(params.q3);
      q3Roots.forEach(function (rootText) {
        var angle = q3AngleFromTex(rootText);
        if (!(angle >= 0 && angle < 2 * Math.PI) || !q3DomainValid(q3IdentityIndexValue, angle) ||
            Math.abs(q3ExpressionValue(q3IdentityIndexValue, angle) - targetNumber) > 1e-9) {
          errors.push('q3-root-verification');
        }
      });
    }
    var q4aTypeValue = q4aType(params.q4a);
    if (q4aTypeValue === 'exact-angle') {
      if (['sin', 'cos', 'tan'].indexOf(params.q4a.fn) < 0 || [1, 5, 7, 11].indexOf(params.q4a.angle) < 0 ||
          Math.abs(q4aNumber(params.q4a) - exactQ4aNumber(params.q4a)) > 1e-10) errors.push('q4a-exact-value');
    } else {
      var q4aPool = Q4A_REVERSE_POOLS[q4aTypeValue], q4aCombined = q4aCombinedDegrees(params.q4a), q4aPreviousRepeat = false;
      for (var priorVersion = 2; priorVersion < version; priorVersion += 1) {
        if (q4aCombo(params.q4a) === q4aCombo(parametersFor(priorVersion).q4a)) q4aPreviousRepeat = true;
      }
      if (!q4aPool || q4aPool.every(function (pair) {
        return pair[0] !== params.q4a.firstDegrees || pair[1] !== params.q4a.secondDegrees;
      }) || Q4A_STANDARD_TEX[q4aFunction(params.q4a)][String(q4aCombined)] !== q4aValue(params.q4a) ||
          Math.abs(q4aNumber(params.q4a) - Math[q4aFunction(params.q4a)](q4aCombined * Math.PI / 180)) > 1e-10 ||
          q4aPreviousRepeat) errors.push('q4a-reverse-formula');
    }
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
      if (q4aTypeValue === 'exact-angle' && (Q4A_POOL.map(q4aCombo).indexOf(q4aCombo(params.q4a)) < 0 ||
          q4aCombo(params.q4a) === q4aCombo(ORIGINAL.q4a) ||
          q4aCombo(params.q4a) === q4aCombo(FIXED_V1.q4a))) errors.push('q4a-combination-baseline-repeat');
    }
    return { valid: errors.length === 0, reasons: errors,
      algebra: { q1Perimeter: perimeter, q1Area: area, q2Tan: q2Tan(params.q2), q2Sec: q2Sec(params.q2), q2Cosec: q2Cosec(params.q2) } };
  }
  function exactQ4aNumber(params) {
    if (params.fn === 'tan') {
      var root3 = Math.sqrt(3);
      return { tan1: 2 - root3, tan5: 2 + root3,
        tan7: -2 - root3, tan11: -2 + root3 }['tan' + params.angle];
    }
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
      else if (index === 3) left = Math.cos(x + Math.PI / 3) + Math.cos(x - Math.PI / 3);
      else return [-0.51, 0.17, 0.63].every(function (y) {
        var sin = Math.sin, cos = Math.cos;
        if (index === 4) left = sin(x + y) + sin(x - y);
        else if (index === 5) left = cos(x - y) - cos(x + y);
        else if (index === 6) left = sin(x + y) * sin(x - y);
        else if (index === 7) left = cos(x + y) * cos(x - y);
        else if (index === 8) left = Math.tan(x + Math.PI / 4);
        else left = sin(x + y) / (cos(x) * cos(y));
        var right = index === 4 ? 2 * sin(x) * cos(y) :
          index === 5 ? 2 * sin(x) * sin(y) :
            index === 6 ? sin(x) * sin(x) - sin(y) * sin(y) :
              index === 7 ? cos(x) * cos(x) - sin(y) * sin(y) :
                index === 8 ? (1 + Math.tan(x)) / (1 - Math.tan(x)) : Math.tan(x) + Math.tan(y);
        return Math.abs(left - right) < 1e-9;
      });
      var right = index === 0 ? Math.sqrt(3) * Math.cos(x) :
        index === 3 ? Math.cos(x) : Math.sqrt(3) * Math.sin(x);
      return Math.abs(left - right) < 1e-10;
    });
  }
  function verifyIdentityExpansion(index) {
    if (index >= 4) {
      var rootSamples = [-0.51, 0.17, 0.63];
      return rootSamples.every(function (y) {
        var sinY = Math.sin(y), cosY = Math.cos(y), sinX = Math.sin(0.37), cosX = Math.cos(0.37);
        if (index === 4) {
          var expandedSines = (sinX * cosY + cosX * sinY) + (sinX * cosY - cosX * sinY);
          return Math.abs(expandedSines - 2 * sinX * cosY) < 1e-12;
        }
        if (index === 5) {
          var expandedCosineDifference = (cosX * cosY + sinX * sinY) - (cosX * cosY - sinX * sinY);
          return Math.abs(expandedCosineDifference - 2 * sinX * sinY) < 1e-12;
        }
        if (index === 6) {
          var expandedProduct = sinX * sinX * cosY * cosY - cosX * cosX * sinY * sinY;
          var simplified = sinX * sinX - sinY * sinY;
          return Math.abs(expandedProduct - simplified) < 1e-12;
        }
        if (index === 7) {
          var expandedCosines = cosX * cosX * cosY * cosY - sinX * sinX * sinY * sinY;
          var simplifiedCosines = cosX * cosX - sinY * sinY;
          return Math.abs(expandedCosines - simplifiedCosines) < 1e-12;
        }
        if (index === 8) {
          var tangentAdditionNumerator = Math.sin(0.37) + Math.cos(0.37);
          var tangentAdditionDenominator = Math.cos(0.37) - Math.sin(0.37);
          return Math.abs(tangentAdditionNumerator / tangentAdditionDenominator -
            (1 + Math.tan(0.37)) / (1 - Math.tan(0.37))) < 1e-12;
        }
        var expandedNumerator = Math.sin(0.37) * cosY + Math.cos(0.37) * sinY;
        var separatedRatios = Math.tan(0.37) + Math.tan(y);
        return Math.abs(expandedNumerator / (Math.cos(0.37) * cosY) - separatedRatios) < 1e-12;
      });
    }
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
        { withStudentInfo: false, blocks: [{ kind: 'answerHeading', text: 'M = method mark; A = accuracy mark.' }].concat(firstSteps.map(function (step) {
          var block = { kind: 'answerStep', text: step.text, mark: step.mark, markLabel: step.markLabel };
          if (step.check) block.check = true;
          if (step.note) block.note = true;
          return block;
        })) },
        { withStudentInfo: false, blocks: secondSteps.map(function (step) {
          var block = { kind: 'answerStep', text: step.text, mark: step.mark, markLabel: step.markLabel };
          if (step.check) block.check = true;
          if (step.note) block.note = true;
          return block;
        }).concat([{ kind: 'answerHeading', text: 'Total: 20 marks = 12M + 8A.' }]) }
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
