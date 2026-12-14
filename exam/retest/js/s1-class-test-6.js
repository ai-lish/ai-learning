(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.RetestS1ClassTest6 = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var ID = 's1-class-test-6';
  var ANSWER_KEYS = 'BCDACBBDACABCBDAADDC';
  var MARKS = Object.freeze({
    q1: 1, q2: 1, q3: 1, q4: 1, q5: 1, q6: 1, q7: 1, q8: 1, q9: 1, q10: 1,
    q11: 1, q12: 1, q13: 1, q14: 1, q15: 1, q16: 1, q17: 1, q18: 1, q19: 1, q20: 1
  });
  var MARKING = Object.freeze({
    q1: Object.freeze({ M: 0, A: 1 }), q2: Object.freeze({ M: 0, A: 1 }),
    q3: Object.freeze({ M: 0, A: 1 }), q4: Object.freeze({ M: 0, A: 1 }),
    q5: Object.freeze({ M: 0, A: 1 }), q6: Object.freeze({ M: 0, A: 1 }),
    q7: Object.freeze({ M: 0, A: 1 }), q8: Object.freeze({ M: 0, A: 1 }),
    q9: Object.freeze({ M: 0, A: 1 }), q10: Object.freeze({ M: 0, A: 1 }),
    q11: Object.freeze({ M: 0, A: 1 }), q12: Object.freeze({ M: 0, A: 1 }),
    q13: Object.freeze({ M: 0, A: 1 }), q14: Object.freeze({ M: 0, A: 1 }),
    q15: Object.freeze({ M: 0, A: 1 }), q16: Object.freeze({ M: 0, A: 1 }),
    q17: Object.freeze({ M: 0, A: 1 }), q18: Object.freeze({ M: 0, A: 1 }),
    q19: Object.freeze({ M: 0, A: 1 }), q20: Object.freeze({ M: 0, A: 1 })
  });
  var LETTERS = ['A', 'B', 'C', 'D'];
  var PICKED_INDEX = {};
  var ANSWER_SEQUENCE_CACHE = { 1: ANSWER_KEYS };

  var FIXED_V1 = Object.freeze({
    mc: Object.freeze([
      Object.freeze({ stem: '12 和 18 的最小公倍數是', options: Object.freeze(['6', '36', '72', '216']), answer: 'B', solution: '$12=2^2\\times 3$，$18=2\\times 3^2$，LCM $=2^2\\times 3^2=36$' }),
      Object.freeze({ stem: '若 $x=-3$，求 $2x^2+4x$ 的值。', options: Object.freeze(['−30', '−6', '6', '30']), answer: 'C', solution: '$2\\left(-3\\right)^2+4\\left(-3\\right)=18-12=6$' }),
      Object.freeze({ stem: '化簡 $5(x-2)-2(3x-1)$。', options: Object.freeze(['$-x-12$', '$11x-8$', '$-x+8$', '$-x-8$']), answer: 'D', solution: '$5x-10-6x+2=-x-8$' }),
      Object.freeze({ stem: '數列 5, 9, 13, 17, … 的第 15 項是', options: Object.freeze(['61', '60', '65', '57']), answer: 'A', solution: '公差 $=4$，第 15 項 $=5+14\\times 4=61$' }),
      Object.freeze({ stem: '解方程\n$\\frac{x-1}{3}=\\frac{x+3}{5}$', options: Object.freeze(['$x=2$', '$x=4$', '$x=7$', '$x=-7$']), answer: 'C', solution: '$5(x-1)=3(x+3)$，$5x-5=3x+9$，$2x=14$，$x=7$' }),
      Object.freeze({ stem: '某數的 4 倍減 7，等於該數的 2 倍加 9。求該數。', options: Object.freeze(['1', '8', '16', '−8']), answer: 'B', solution: '設該數為 $x$，$4x-7=2x+9$，$2x=16$，$x=8$' }),
      Object.freeze({ stem: '把每個數捨入至 1 位有效數字後，估算下式的值：\n$\\frac{6.2\\times 39}{0.48}$', options: Object.freeze(['48', '480', '4 800', '120']), answer: 'B', solution: '$\\frac{6.2\\times 39}{0.48}≈\\frac{6\\times 40}{0.5}=480$' }),
      Object.freeze({ stem: '45 cm 是 1.5 m 的百分之幾？', options: Object.freeze(['3%', '300%', '0.3%', '30%']), answer: 'D', solution: '1.5 m = 150 cm，$\\frac{45}{150}\\times 100%=30%$' }),
      Object.freeze({ stem: '某班有 40 名學生，其中 14 名戴眼鏡。不戴眼鏡的學生佔全班人數的百分之幾？', options: Object.freeze(['65%', '35%', '26%', '14%']), answer: 'A', solution: '不戴眼鏡 = 40 − 14 = 26，$\\frac{26}{40}\\times 100%=65%$' }),
      Object.freeze({ stem: '小芬用了存款的 35% 後，還剩 520 元。求她原有的存款。', options: Object.freeze(['182 元', '702 元', '800 元', '338 元']), answer: 'C', solution: '設原有存款為 $x$ 元，$(1-35%)x=520$，$0.65x=520$，$x=800$' }),
      Object.freeze({ stem: '解方程\n$\\frac{2x+1}{3}-\\frac{x-2}{4}=5$', options: Object.freeze(['$x=10$', '$x=5$', '$x=2$', '$x=14$']), answer: 'A', solution: '$\\frac{2x+1}{3}-\\frac{x-2}{4}=5$，$4(2x+1)-3(x-2)=60$，$8x+4-3x+6=60$，$5x=50$，$x=10$' }),
      Object.freeze({ stem: '長方形的長比闊的 2 倍少 3 cm，周界為 54 cm。求長方形的長。', options: Object.freeze(['10 cm', '17 cm', '13.5 cm', '19 cm']), answer: 'B', solution: '設闊為 $x$ cm，則長為 $(2x-3)$ cm。$2[x+(2x-3)]=54$，$6x-6=54$，$x=10$，長 $=2(10)-3=17$ cm' }),
      Object.freeze({ stem: '某學校有 800 名學生，其中 55% 是男生。男生有多少名？', options: Object.freeze(['44 名', '360 名', '440 名', '455 名']), answer: 'C', solution: '800 × 55% = 440（名）' }),
      Object.freeze({ stem: '承上題，女生中有 30% 參加了合唱團。參加合唱團的女生有多少名？', options: Object.freeze(['132 名', '108 名', '240 名', '252 名']), answer: 'B', solution: '女生人數 = 800 − 440 = 360，360 × 30% = 108（名）' }),
      Object.freeze({ stem: '水缸內的水用去 40% 後，尚餘 75 L。求水缸原有多少水。', options: Object.freeze(['105 L', '45 L', '187.5 L', '125 L']), answer: 'D', solution: '原有水量 = 75 ÷ (1 − 40%) = 75 ÷ 60% = 125（L）' }),
      Object.freeze({ stem: '承上題，再用去餘下的水的 20%，水缸內尚餘多少水？', options: Object.freeze(['60 L', '55 L', '15 L', '100 L']), answer: 'A', solution: '尚餘水量 = 75 × (1 − 20%) = 60（L）' }),
      Object.freeze({ stem: '把下列分數化為百分數：\n$\\frac{3}{8}$', options: Object.freeze(['37.5%', '0.375%', '3.75%', '38%']), answer: 'A', solution: '$\\frac{3}{8}=0.375=37.5%$' }),
      Object.freeze({ stem: '把 0.045 化為百分數，答案是', options: Object.freeze(['45%', '0.45%', '450%', '4.5%']), answer: 'D', solution: '0.045 = 4.5%' }),
      Object.freeze({ stem: '2.4 kg 的 15% 是', options: Object.freeze(['36 g', '0.036 g', '1.6 kg', '360 g']), answer: 'D', solution: '2.4 kg = 2 400 g，2 400 × 15% = 360（g）' }),
      Object.freeze({ stem: '某商店有 250 件貨品，賣出 60% 後，再賣出餘下貨品的一半。尚餘多少件貨品？', options: Object.freeze(['75 件', '25 件', '50 件', '100 件']), answer: 'C', solution: '餘下 250 × (1 − 60%) = 100，100 ÷ 2 = 50（件）' })
    ])
  });

  var Q1_POOL = [[14, 21], [16, 24], [18, 30], [20, 30], [21, 35], [24, 36]];
  var Q2_POOL = [[3, 4, -2], [2, 7, 3], [4, 3, -4], [5, 2, 2], [6, 5, 1], [7, 3, -1]];
  var Q3_POOL = [[4, 3, 2, 3, 5], [7, 2, 2, 3, 5], [8, 2, 2, 3, 1], [7, 3, 2, 2, 1], [9, 2, 3, 2, 7], [8, 3, 2, 2, 5]];
  var Q4_POOL = [[7, 5, 11], [8, 6, 9], [6, 7, 12], [12, 3, 14], [9, 8, 10], [11, 6, 14]];
  var Q6_X_POOL = [6, 7, 9, 10, 12, 13];
  var Q7_POOL = [[7.1, 48, 0.52], [5.9, 46, 0.42], [8.2, 34, 0.37], [3.6, 48, 0.51], [6.7, 53, 0.61], [4.8, 37, 0.52]];
  var Q8_POOL = [[64, 2.5], [80, 2], [35, 1.4], [54, 1.2], [90, 2.4], [48, 1.6]];
  var Q9_POOL = [[60, 18], [30, 6], [80, 20], [40, 12], [50, 10], [70, 14]];
  var Q10_POOL = [[20, 400], [40, 600], [25, 750], [50, 650], [30, 700], [45, 880]];
  var Q13_POOL = [[800, 55], [1000, 60], [1200, 45], [1600, 65], [2000, 40], [2400, 75]];
  var Q15_POOL = [[20, 400], [40, 600], [25, 750], [50, 650], [30, 700], [45, 880]];
  var Q16_PCT_POOL = [20, 40, 60, 80];
  var Q17_POOL = [[1, 8], [3, 16], [5, 8], [7, 16], [11, 40], [9, 40]];
  var Q18_POOL = [0.032, 0.075, 0.016, 0.125, 0.008, 0.064];
  var Q19_POOL = [[1.8, 20], [3.2, 25], [4.5, 12], [2.5, 18], [6.4, 15], [3.6, 22]];
  var Q20_POOL = [[320, 50], [600, 70], [700, 80], [560, 60], [540, 60], [480, 75]];

  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function parseVersion(value) {
    var match = String(value == null ? '' : value).trim().match(/^V?([1-9][0-9]*)$/i);
    if (!match || !Number.isSafeInteger(Number(match[1]))) throw new Error('Version must be a positive integer such as V1.');
    return Number(match[1]);
  }
  function hash32(text) {
    var hash = 2166136261;
    for (var i = 0; i < text.length; i += 1) { hash ^= text.charCodeAt(i); hash = Math.imul(hash, 16777619); }
    return hash >>> 0;
  }
  function seededShuffle(values, seedText) {
    var output = values.slice(), state = hash32(seedText);
    for (var index = output.length - 1; index > 0; index -= 1) {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      var other = state % (index + 1), temporary = output[index];
      output[index] = output[other];
      output[other] = temporary;
    }
    return output;
  }
  function answerSequenceForVersion(version) {
    if (ANSWER_SEQUENCE_CACHE[version]) return ANSWER_SEQUENCE_CACHE[version];
    var used = Object.create(null), base = [];
    used[ANSWER_KEYS] = true;
    for (var previous = 2; previous < version; previous += 1) {
      used[answerSequenceForVersion(previous)] = true;
    }
    LETTERS.forEach(function (letter) {
      for (var count = 0; count < 5; count += 1) base.push(letter);
    });
    for (var candidate = 0; candidate < 1000; candidate += 1) {
      var sequence = seededShuffle(base, ID + '|answer-sequence|V' + version + '|candidate|' + candidate).join('');
      if (!used[sequence]) {
        ANSWER_SEQUENCE_CACHE[version] = sequence;
        return sequence;
      }
    }
    throw new Error('Unable to create a distinct balanced answer sequence.');
  }
  function pick(pool, version, key) {
    var offset = hash32(ID + '|' + key) % pool.length;
    var index = (version - 2 + offset) % pool.length;
    PICKED_INDEX[key] = index;
    return clone(pool[index]);
  }
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var r = a % b; a = b; b = r; } return a; }
  function fmt(value) { return Number.isInteger(value) ? String(value) : String(Number(value.toFixed(4))); }
  function fmtChoice(value) { return Number.isInteger(value) ? String(value) : String(Number(value.toFixed(2))); }
  function optionUnit(value) {
    var match = String(value).match(/(cm|m|元|名|L|g|件|%)\s*$/);
    return match ? match[1] : '';
  }
  function optionNumber(value) {
    var match = String(value).match(/(-?\d+(?:\.\d+)?)\s*(?:cm|m|元|名|L|g|件|%)\s*$/);
    return match ? Number(match[1]) : NaN;
  }
  function mcItem(stem, options, answer, solution, params, variationType) {
    var values = options.map(String), correctIndex = LETTERS.indexOf(answer), correct = values[correctIndex];
    if (new Set(values).size !== 4) {
      var match = correct.match(/^(-?\d+(?:\.\d+)?)(.*)$/);
      if (!match) throw new Error('Generated multiple-choice distractors must be distinct.');
      var target = Number(match[1]), suffix = match[2], candidates = [], offsets = [1, -1, 2, -2, 3, -3, 5, -5, 10, -10];
      offsets.forEach(function (offset) {
        var candidate = fmt(target + offset) + suffix;
        if (candidate !== correct && candidates.indexOf(candidate) < 0) candidates.push(candidate);
      });
      values = new Array(4);
      values[correctIndex] = correct;
      var cursor = 0;
      for (var index = 0; index < 4; index += 1) if (index !== correctIndex) values[index] = candidates[cursor++];
    }
    return { stem: stem, options: values, answer: answer, solution: solution, variationType: variationType,
      params: Object.assign({}, params || {}, { correctOption: correct }) };
  }
  function resultForVersion(number) {
    if (number === 1) return FIXED_V1.mc.map(function (item, index) {
      return Object.assign({ variationType: 'fixed-v1' }, clone(item), {
        params: { sourceQuestion: index + 1, correctOption: item.options[LETTERS.indexOf(item.answer)] }
      });
    });
    var items = [], x, a, b, value, opts, correct, part, whole, amount, rate, base, remaining, p, q, d;

    var pair = pick(Q1_POOL, number, 'q1');
    a = pair[0]; b = pair[1]; value = a * b / gcd(a, b);
    items.push(mcItem(a + ' 和 ' + b + ' 的最小公倍數是', [gcd(a, b), value, value * 2, a * b], 'B',
      '$' + a + '=' + factorText(a) + '$，$' + b + '=' + factorText(b) + '$，LCM $=' + factorText(value) + '=' + value + '$',
      { a: a, b: b, lcm: value }, 'lcm-factorisation'));

    var q2 = pick(Q2_POOL, number, 'q2');
    a = q2[0]; b = q2[1]; x = q2[2]; value = a * x * x + b * x;
    opts = [a * x * x - b * x, (a + b) * x, value, a * x + b];
    items.push(mcItem('若 $x=' + signed(x) + '$，求 $' + a + 'x^2' + signedTerm(b, 'x') + '$ 的值。', opts, 'C',
      '$' + a + '(' + signed(x) + ')^2' + signedTerm(b, '(' + signed(x) + ')') + '=' + (a * x * x) + (b * x < 0 ? '-' : '+') + Math.abs(b * x) + '=' + value + '$',
      { a: a, b: b, x: x }, 'substitution-value'));

    var q3 = pick(Q3_POOL, number, 'q3');
    var q3Coefficient = q3[0] - q3[2] * q3[3], q3Constant = -q3[0] * q3[1] + q3[2] * q3[4];
    correct = pairText(q3Coefficient, q3Constant);
    opts = [pairText(-q3Coefficient, q3Constant), pairText(q3Coefficient, -q3Constant), pairText(-q3Coefficient, -q3Constant), correct];
    items.push(mcItem('化簡 $' + q3[0] + '(x-' + q3[1] + ')-' + q3[2] + '(' + q3[3] + 'x-' + q3[4] + ')$。', opts, 'D',
      '$' + q3[0] + 'x-' + q3[0] * q3[1] + '-' + q3[2] * q3[3] + 'x+' + q3[2] * q3[4] + '=' +
        correct.slice(1, -1) + '$',
      { p: q3[0], m: q3[1], q: q3[2], r: q3[3], n: q3[4], coefficient: q3Coefficient, constant: q3Constant }, 'simplify-distributive'));

    var q4 = pick(Q4_POOL, number, 'q4');
    value = q4[0] + (q4[2] - 1) * q4[1];
    opts = [value, value - q4[1], value + q4[1], value + 2 * q4[1]];
    items.push(mcItem('數列 ' + q4[0] + ', ' + (q4[0] + q4[1]) + ', ' + (q4[0] + 2 * q4[1]) + ', … 的第 ' + q4[2] + ' 項是', opts, 'A',
      '公差 $=' + q4[1] + '$，第 ' + q4[2] + ' 項 $=' + q4[0] + '+(' + (q4[2] - 1) + ')\\times ' + q4[1] + '=' + value + '$',
      { first: q4[0], difference: q4[1], term: q4[2], answer: value }, 'arithmetic-sequence'));

    var q5 = pick(q5Pool(), number, 'q5');
    x = q5.x; value = q5.answer;
    opts = [value + 2, value - 1, value, -value];
    items.push(mcItem('解方程\n$\\frac{x-' + q5.a + '}{' + q5.b + '}=\\frac{x+' + q5.c + '}{' + q5.d + '}$', opts, 'C',
      '$\\frac{x-' + q5.a + '}{' + q5.b + '}=\\frac{x+' + q5.c + '}{' + q5.d + '}$，$' + q5.d + '(x-' + q5.a + ')=' + q5.b + '(x+' + q5.c + ')$，$' + q5.d + 'x-' + q5.d * q5.a + '=' + q5.b + 'x+' + q5.b * q5.c + '$，$' + (q5.d - q5.b) + 'x=' + (q5.d * q5.a + q5.b * q5.c) + '$，$x=' + value + '$ //',
      q5, 'linear-fraction-equation'));

    x = pick(Q6_X_POOL, number, 'q6');
    var leftConstant = x - 2, rightConstant = x + 2;
    opts = [x - 7, x, x + 8, -x];
    items.push(mcItem('某數的 4 倍減 ' + leftConstant + '，等於該數的 2 倍加 ' + rightConstant + '。求該數。', opts, 'B',
      '設該數為 $x$，$4x-' + leftConstant + '=2x+' + rightConstant + '$，$2x=' +
        (leftConstant + rightConstant) + '$，$x=' + x + '$',
      { x: x, leftConstant: leftConstant, rightConstant: rightConstant }, 'linear-equation'));

    var q7 = pick(Q7_POOL, number, 'q7');
    var roundedA = Math.round(q7[0] / Math.pow(10, Math.floor(Math.log10(q7[0])))) * Math.pow(10, Math.floor(Math.log10(q7[0])));
    var roundedB = Math.round(q7[1] / Math.pow(10, Math.floor(Math.log10(q7[1])))) * Math.pow(10, Math.floor(Math.log10(q7[1])));
    var roundedC = Math.round(q7[2] / Math.pow(10, Math.floor(Math.log10(q7[2])))) * Math.pow(10, Math.floor(Math.log10(q7[2])));
    value = roundedA * roundedB / roundedC;
    value = Number(value.toFixed(2));
    opts = [value / 10, value, value * 10, value / 4];
    items.push(mcItem('把每個數捨入至 1 位有效數字後，估算下式的值：\n$\\frac{' + q7[0] + '\\times ' + q7[1] + '}{' + q7[2] + '}$',
      opts.map(function (n) { return fmtChoice(n); }), 'B',
      '$\\frac{' + q7[0] + '\\times ' + q7[1] + '}{' + q7[2] + '}≈\\frac{' + roundedA + '\\times ' + roundedB + '}{' + roundedC + '}=' + value + '$',
      { a: q7[0], b: q7[1], c: q7[2], roundedA: roundedA, roundedB: roundedB, roundedC: roundedC, answer: value }, 'one-significant-figure-estimate'));

    var q8 = pick(Q8_POOL, number, 'q8');
    part = q8[0]; whole = q8[1] * 100;
    value = part / whole * 100;
    opts = [value / 10, value * 10, value / 100, value];
    items.push(mcItem(part + ' cm 是 ' + q8[1] + ' m 的百分之幾？', opts.map(function (n) { return fmtChoice(n) + '%'; }), 'D',
      q8[1] + ' m = ' + whole + ' cm，$\\frac{' + part + '}{' + whole + '}\\times 100%=' + fmt(value) + '%$',
      { centimetres: part, metres: q8[1], percentage: value }, 'percentage-unit-conversion'));

    var q9 = pick(Q9_POOL, number, 'q9');
    value = (q9[0] - q9[1]) / q9[0] * 100;
    var wearingPercent = q9[1] / q9[0] * 100;
    opts = [value, wearingPercent, q9[0] - q9[1], q9[1]];
    items.push(mcItem('某班有 ' + q9[0] + ' 名學生，其中 ' + q9[1] + ' 名戴眼鏡。不戴眼鏡的學生佔全班人數的百分之幾？',
      opts.map(function (n) { return fmtChoice(n) + '%'; }), 'A',
      '不戴眼鏡 = ' + q9[0] + ' − ' + q9[1] + ' = ' + (q9[0] - q9[1]) + '，$\\frac{' + (q9[0] - q9[1]) + '}{' + q9[0] + '}\\times 100%=' + fmt(value) + '%$',
      { total: q9[0], glasses: q9[1], percentage: value }, 'percentage-complement'));

    var q10 = pick(Q10_POOL, number, 'q10');
    var spentPercentage = q10[0], remainingMoney = q10[1];
    value = remainingMoney / (1 - spentPercentage / 100);
    value = remainingMoney * 100 / (100 - spentPercentage);
    opts = [remainingMoney * spentPercentage / 100, remainingMoney * (1 + spentPercentage / 100),
      value, remainingMoney / (1 + spentPercentage / 100)];
    items.push(mcItem('小芬用了存款的 ' + spentPercentage + '% 後，還剩 ' + remainingMoney + ' 元。求她原有的存款。',
      opts.map(function (n) { return fmtChoice(n) + ' 元'; }), 'C',
      '設原有存款為 $x$ 元，$(1-' + spentPercentage + '%)x=' + remainingMoney + '$，$' + fmt(1 - spentPercentage / 100) + 'x=' + remainingMoney + '$，$x=' + fmt(value) + '$ //',
      { spentPercentage: spentPercentage, remaining: remainingMoney, original: value }, 'reverse-percentage'));

    var q11 = pick(q11Pool(), number, 'q11');
    x = q11.x; value = x;
    opts = [value, value + 1, value + 3, -value];
    items.push(mcItem('解方程\n$\\frac{' + q11.a + 'x+' + q11.b + '}{' + q11.m + '}-\\frac{x-' + q11.d + '}{' + q11.n + '}=' + q11.rhs + '$', opts.map(function (n) { return '$x=' + n + '$'; }), 'A',
      '$\\frac{' + q11.a + 'x+' + q11.b + '}{' + q11.m + '}-\\frac{x-' + q11.d + '}{' + q11.n + '}=' + q11.rhs + '$，$' + q11.n + '(' + q11.a + 'x+' + q11.b + ')-' + q11.m + '(x-' + q11.d + ')=' + (q11.m * q11.n * q11.rhs) + '$，$' + (q11.a * q11.n) + 'x+' + (q11.b * q11.n) + '-' + q11.m + 'x+' + (q11.m * q11.d) + '=' + (q11.m * q11.n * q11.rhs) + '$，$' + (q11.a * q11.n - q11.m) + 'x=' + (q11.m * q11.n * q11.rhs - q11.b * q11.n - q11.m * q11.d) + '$，$x=' + x + '$ //',
      q11, 'linear-fraction-equation'));

    var q12 = pick(q12Pool(), number, 'q12');
    value = q12.k * q12.width - q12.d;
    opts = [q12.width, value, q12.perimeter / 3, value + 2 * q12.d];
    items.push(mcItem('長方形的長比闊的 ' + q12.k + ' 倍少 ' + q12.d + ' cm，周界為 ' + q12.perimeter + ' cm。求長方形的長。',
      opts.map(function (n) { return fmtChoice(n) + ' cm'; }), 'B',
      '設闊為 $x$ cm，則長為 $(' + q12.k + 'x-' + q12.d + ')$ cm。$2[x+(' + q12.k + 'x-' + q12.d + ')]=' + q12.perimeter + '$，$2(' + (q12.k + 1) + 'x-' + q12.d + ')=' + q12.perimeter + '$，$' + (2 * (q12.k + 1)) + 'x-' + (2 * q12.d) + '=' + q12.perimeter + '$，$x=' + q12.width + '$，長 $=' + value + '\\text{ cm}$ //',
      q12, 'rectangle-perimeter'));

    var q13 = pick(Q13_POOL, number, 'q13');
    value = q13[0] * q13[1] / 100;
    opts = [q13[0] - value, value + q13[0] / 100, value, q13[0] * (q13[1] - 5) / 100];
    items.push(mcItem('某學校有 ' + q13[0] + ' 名學生，其中 ' + q13[1] + '% 是男生。男生有多少名？',
      opts.map(function (n) { return fmtChoice(n) + ' 名'; }), 'C', q13[0] + ' × ' + q13[1] + '% = ' + fmt(value) + '（名） //',
      { total: q13[0], boysPercentage: q13[1], boys: value }, 'percentage-of-quantity'));

    var girls = q13[0] - value;
    var q14Index = (number - 2 + hash32(ID + '|q14') % 6) % 6;
    PICKED_INDEX.q14 = q14Index;
    var q14Pct = [20, 25, 30, 35, 40, 45][q14Index];
    var q14Answer = girls * q14Pct / 100;
    opts = [value * q14Pct / 100, q14Answer, q13[0] * q14Pct / 100, q14Answer + q13[0] / 100];
    items.push(mcItem('承上題，女生中有 ' + q14Pct + '% 參加了合唱團。參加合唱團的女生有多少名？',
      opts.map(function (n) { return fmtChoice(n) + ' 名'; }), 'B',
      '女生人數 = ' + q13[0] + ' − ' + fmt(value) + ' = ' + fmt(girls) + '，' + fmt(girls) + ' × ' + q14Pct + '% = ' + fmt(q14Answer) + '（名） //',
      { girls: girls, choirPercentage: q14Pct, answer: q14Answer }, 'percentage-of-remainder'));

    var q15 = pick(Q15_POOL, number, 'q15');
    var q15Pct = q15[0], q15Remaining = q15[1];
    value = q15Remaining * 100 / (100 - q15Pct);
    opts = [q15Remaining, q15Remaining * (q15Pct / 100), q15Remaining * (1 + q15Pct / 100), value];
    items.push(mcItem('水缸內的水用去 ' + q15Pct + '% 後，尚餘 ' + q15Remaining + ' L。求水缸原有多少水。',
      opts.map(function (n) { return fmtChoice(n) + ' L'; }), 'D',
      '原有水量 = ' + q15Remaining + ' ÷ (1 − ' + q15Pct + '%) = ' + q15Remaining + ' ÷ ' + fmt(100 - q15Pct) + '% = ' + fmt(value) + '（L） //',
      { usedPercentage: q15Pct, remaining: q15Remaining, original: value }, 'reverse-percentage'));

    var q16Index = (number - 2 + hash32(ID + '|q16') % Q16_PCT_POOL.length) % Q16_PCT_POOL.length;
    PICKED_INDEX.q16 = q16Index;
    var q16Pct = Q16_PCT_POOL[q16Index], q16Remaining = q15Remaining;
    value = Math.round(q16Remaining * (100 - q16Pct) / 100);
    opts = [value, q16Remaining * q16Pct / 100, q16Remaining + q16Pct, q16Remaining * (1 + q16Pct / 100)];
    items.push(mcItem('承上題，再用去餘下的水的 ' + q16Pct + '%，水缸內尚餘多少水？',
      opts.map(function (n) { return fmtChoice(n) + ' L'; }), 'A',
      '尚餘水量 = ' + fmt(q16Remaining) + ' × (1 − ' + q16Pct + '%) = ' + fmt(value) + '（L） //',
      { remaining: q16Remaining, usedPercentage: q16Pct, answer: value }, 'percentage-of-remainder'));

    var q17 = pick(Q17_POOL, number, 'q17');
    var q17Pct = q17[0] / q17[1] * 100;
    opts = [q17Pct, q17Pct / 100, q17Pct / 10, Math.round(q17Pct)];
    items.push(mcItem('把下列分數化為百分數：\n$\\frac{' + q17[0] + '}{' + q17[1] + '}$', opts.map(function (n) { return fmtChoice(n) + '%'; }), 'A',
      '$\\frac{' + q17[0] + '}{' + q17[1] + '}=' + fmt(q17[0] / q17[1]) + '=' + fmt(q17Pct) + '%$ //',
      { numerator: q17[0], denominator: q17[1], percentage: q17Pct }, 'fraction-to-percentage'));

    var q18 = pick(Q18_POOL, number, 'q18');
    var q18Pct = q18 * 100;
    opts = [q18Pct * 10, q18Pct / 10, q18Pct * 100, q18Pct];
    items.push(mcItem('把 ' + q18 + ' 化為百分數，答案是', opts.map(function (n) { return fmtChoice(n) + '%'; }), 'D',
      fmt(q18) + ' = ' + fmt(q18Pct) + '% //', { decimal: q18, percentage: q18Pct }, 'decimal-to-percentage'));

    var q19 = pick(Q19_POOL, number, 'q19');
    var q19Grams = q19[0] * 1000 * q19[1] / 100;
    opts = [fmtChoice(q19Grams / 10) + ' g', fmtChoice(q19Grams / 1000) + ' g', fmtChoice(q19[0] * 1000) + ' g', fmtChoice(q19Grams) + ' g'];
    items.push(mcItem(q19[0] + ' kg 的 ' + q19[1] + '% 是', opts, 'D',
      q19[0] + ' kg = ' + fmt(q19[0] * 1000) + ' g，' + fmt(q19[0] * 1000) + ' × ' + q19[1] + '% = ' + fmt(q19Grams) + '（g） //',
      { kilograms: q19[0], percentage: q19[1], grams: q19Grams }, 'percentage-with-unit-conversion'));

    var q20 = pick(Q20_POOL, number, 'q20');
    var q20SoldPct = q20[1];
    value = Math.round(q20[0] * (100 - q20SoldPct) / 200);
    opts = [value * 1.5, value / 2, value, value * 2];
    items.push(mcItem('某商店有 ' + q20[0] + ' 件貨品，賣出 ' + q20SoldPct + '% 後，再賣出餘下貨品的一半。尚餘多少件貨品？',
      opts.map(function (n) { return fmtChoice(n) + ' 件'; }), 'C',
      '餘下 ' + q20[0] + ' × (1 − ' + q20SoldPct + '%) = ' + fmt(q20[0] * (1 - q20SoldPct / 100)) + '，' + fmt(q20[0] * (1 - q20SoldPct / 100)) + ' ÷ 2 = ' + fmt(value) + '（件） //',
      { total: q20[0], soldPercentage: q20SoldPct, answer: value }, 'successive-fractional-sale'));

    var answerSequence = answerSequenceForVersion(number);
    return items.map(function (item, index) {
      var key = 'q' + (index + 1);
      item.variationType = key + '-' + item.variationType + '-candidate-' + PICKED_INDEX[key];
      var correct = item.params.correctOption;
      var distractors = seededShuffle(item.options.filter(function (option) { return option !== correct; }),
        ID + '|option-order|V' + number + '|Q' + (index + 1));
      var correctIndex = LETTERS.indexOf(answerSequence.charAt(index)), ordered = new Array(4), cursor = 0;
      ordered[correctIndex] = correct;
      for (var optionIndex = 0; optionIndex < ordered.length; optionIndex += 1) {
        if (optionIndex !== correctIndex) ordered[optionIndex] = distractors[cursor++];
      }
      item.options = ordered;
      item.answer = answerSequence.charAt(index);
      item.params = Object.assign({}, item.params, { variationType: item.variationType });
      return item;
    });
  }

  function factorText(value) {
    var factors = [], n = value;
    for (var p = 2; p * p <= n; p += 1) {
      var exponent = 0;
      while (n % p === 0) { n /= p; exponent += 1; }
      if (exponent) factors.push(p + (exponent > 1 ? '^' + exponent : ''));
    }
    if (n > 1) factors.push(String(n));
    return factors.join('\\times ');
  }
  function signed(value) { return value < 0 ? '−' + Math.abs(value) : String(value); }
  function signedTerm(value, variable) {
    if (value < 0) return '−' + (Math.abs(value) === 1 ? '' : Math.abs(value)) + variable;
    return '+' + (value === 1 ? '' : value) + variable;
  }
  function pairText(coefficient, constant) {
    var left = coefficient === 0 ? '' : (coefficient === 1 ? '' : coefficient === -1 ? '−' : signed(coefficient)) + 'x';
    var right = constant < 0 ? '−' + Math.abs(constant) : (left ? '+' : '') + constant;
    return '$' + (left || '0') + right + '$';
  }
  function q5Pool() {
    var pool = [];
    for (var b = 2; b <= 7; b += 1) for (var d = 2; d <= 7; d += 1) {
      if (b === d) continue;
      for (var a = 1; a <= 6; a += 1) for (var c = 1; c <= 6; c += 1) {
        var numerator = d * a + b * c, denominator = d - b;
        if (numerator % denominator !== 0) continue;
        var answer = numerator / denominator;
        if (answer === 7 || !Number.isInteger(answer) || answer < 2 || answer > 20) continue;
        pool.push({ a: a, b: b, c: c, d: d, x: answer, answer: answer });
      }
    }
    return pool;
  }
  function q11Pool() {
    var pool = [];
    for (var x = 2; x <= 24; x += 1) for (var d = 1; d <= 12; d += 1) {
      var numerator = 5 * x + 4 + 3 * d;
      if (numerator % 12 !== 0) continue;
      var rhs = numerator / 12;
      if (x === 10 || rhs < 1 || rhs > 24) continue;
      pool.push({ a: 2, b: 1, m: 3, d: d, n: 4, rhs: rhs, x: x });
    }
    return pool;
  }
  function q12Pool() {
    var pool = [];
    for (var k = 2; k <= 3; k += 1) for (var d = 1; d <= 7; d += 1) for (var width = 4; width <= 16; width += 1) {
      var length = k * width - d, perimeter = 2 * (width + length);
      var options = [width, length, perimeter / 3, length + 2 * d];
      if (length === 17 || length <= width || width <= 0 || !Number.isInteger(width) ||
          !Number.isInteger(length) || !Number.isInteger(perimeter / 3) || new Set(options).size !== 4) continue;
      pool.push({ k: k, d: d, width: width, length: length, perimeter: perimeter });
    }
    return pool;
  }
  function markingTotals(steps) {
    return steps.reduce(function (totals, step) {
      var match = String(step.mark || '').match(/(\d+)([MA])/g) || [];
      match.forEach(function (token) { var part = token.match(/(\d+)([MA])/); totals[part[2]] += Number(part[1]); });
      return totals;
    }, { M: 0, A: 0 });
  }
  function escapeMathPercents(text) {
    return String(text).replace(/\$[^$]*\$/g, function (formula) {
      return formula.replace(/%/g, function (symbol, index, value) {
        return index > 0 && value.charAt(index - 1) === '\\' ? symbol : '\\%';
      });
    });
  }
  function splitEquationSteps(segment, splitSingleEquality) {
    var mathMatch = /^(.*?)\$([^$]*)\$(.*)$/.exec(segment);
    if (mathMatch) {
      var mathParts = mathMatch[2].split('=');
      if (mathParts.length === 2 && mathMatch[2].indexOf('≈') >= 0) {
        return [mathMatch[1] + '$' + mathParts[0] + '$', '$=' + mathParts[1] + mathMatch[3] + '$'];
      }
      if (mathParts.length === 2 && splitSingleEquality) {
        return [mathMatch[1] + '$' + mathParts[0] + '$', '$=' + mathParts[1] + mathMatch[3] + '$'];
      }
      if (mathParts.length > 2) {
        var mathLines = [mathMatch[1] + '$' + mathParts[0] + '=' + mathParts[1] + '$'];
        for (var mathIndex = 2; mathIndex < mathParts.length; mathIndex += 1) {
          mathLines.push('$=' + mathParts[mathIndex] + (mathIndex === mathParts.length - 1 ? mathMatch[3] : '') + '$');
        }
        return mathLines;
      }
    }
    if (segment.indexOf('$') < 0 && (segment.match(/=/g) || []).length > 1) {
      var plainParts = segment.split('=');
      return [plainParts[0].trim() + ' = ' + plainParts[1].trim()]
        .concat(plainParts.slice(2).map(function (part) { return '= ' + part.trim(); }));
    }
    return [segment];
  }
  function answerSteps(items) {
    var steps = [];
    items.forEach(function (item, index) {
      var question = String(index + 1), solution = String(item.solution).replace(/\s*\/\/\s*$/, '');
      var lines = [];
      var segments;
      if (index === 11 && solution.indexOf('。') >= 0) {
        var setupEnd = solution.indexOf('。') + 1;
        segments = [solution.slice(0, setupEnd)].concat(solution.slice(setupEnd).replace(/^，/, '').split('，'));
      } else {
        segments = solution.split('，');
      }
      segments.forEach(function (segment) {
        var cleanSegment = escapeMathPercents(segment.trim());
        splitEquationSteps(cleanSegment, index === 2 || index === 7).forEach(function (line) { lines.push(line); });
      });
      lines.forEach(function (line, lineIndex) {
        var lastLine = lineIndex === lines.length - 1;
        steps.push({ question: question,
          text: (lineIndex === 0 ? question + '. ' : '　　') + line + (lastLine ? '　' + item.answer + ' //' : ''),
          mark: lastLine ? '(1A)' : '', markLabel: lastLine ? '— 1A' : '' });
      });
    });
    return steps;
  }
  function answerPages(items, steps) {
    var rows = [];
    for (var row = 0; row < 5; row += 1) {
      var cells = [];
      for (var col = 0; col < 4; col += 1) {
        var number = col * 5 + row + 1;
        cells.push(number + '.　' + items[number - 1].answer);
      }
      rows.push(cells);
    }
    var groups = [];
    steps.forEach(function (step) {
      var group = groups[groups.length - 1];
      if (!group || group.question !== step.question) {
        group = { question: step.question, blocks: [] };
        groups.push(group);
      }
      group.blocks.push({ kind: 'answerStep', question: step.question, text: step.text,
        mark: step.mark, markLabel: step.markLabel });
    });
    function flattenGroups(selected) {
      return selected.reduce(function (blocks, group) { return blocks.concat(group.blocks); }, []);
    }
    var first = [{ kind: 'answerHeading', text: '第一部分　答案表' }, { kind: 'table', rows: rows },
      { kind: 'answerHeading', text: '第二部分　算式' }].concat(flattenGroups(groups.slice(0, 6)));
    var second = flattenGroups(groups.slice(6, 13));
    var third = flattenGroups(groups.slice(13));
    return [{ withStudentInfo: false, blocks: first }, { withStudentInfo: false, blocks: second },
      { withStudentInfo: false, blocks: third }];
  }
  function paperPages(items) {
    var pages = [];
    for (var pageIndex = 0; pageIndex < 4; pageIndex += 1) {
      var blocks = [];
      if (pageIndex === 0) {
        blocks.push({ kind: 'answerHeading', text: '本卷共 20 題，每題 1 分，全卷 20 分。限時 25 分鐘。請用 HB 鉛筆把答案填畫在多項選擇題答題紙上；每題只可填畫一個答案。' });
      }
      items.slice(pageIndex * 5, pageIndex * 5 + 5).forEach(function (item, offset) {
        var number = pageIndex * 5 + offset + 1;
        blocks.push({ kind: 'question', number: String(number), text: item.stem.replace(/\n/g, ' '),
          marks: 1, displayMarks: 1, examMarks: 1 });
        blocks.push({ kind: 'choices', options: item.options, optionDisplayMode: 'plain-or-math',
          answerText: '', hideAnswer: true });
      });
      pages.push({ withStudentInfo: pageIndex === 0, blocks: blocks });
    }
    return pages;
  }
  function generate(versionInput) {
    var number = parseVersion(versionInput), items = resultForVersion(number), answers = {}, questions = { mc: [] }, types = {};
    items.forEach(function (item, index) {
      var key = 'q' + (index + 1);
      answers[key] = item.answer;
      questions.mc.push([item.stem, item.options.slice()]);
      types[key] = item.variationType;
    });
    var params = { mc: items.map(function (item) { return item.params; }),
      variationTypes: number === 1 ? {} : types };
    var steps = answerSteps(items);
    return {
      id: ID, grade: 's1', gradeLabel: '中一級', subject: '數學科',
      name: '班測6 補測（選擇題）', formalName: '班測6（選擇題）',
      version: 'V' + number, academicYear: '2026-2027',
      generalPaperHeaderParts: ['2026-2027', '中一數學', '班測 6（選擇題）'],
      publicExamChoiceLayout: 'vertical', omitMultipleChoiceAnswerSheet: true,
      publicExamPageBreakBeforeQuestions: ['6', '11', '17'],
      defaultClass: '1A', durationMinutes: 25, totalMarks: 20,
      marks: clone(MARKS), marking: clone(MARKING), params: params, questions: questions,
      answers: answers, answerSteps: steps, paperPages: paperPages(items),
      answerPages: answerPages(items, steps), pageCount: 4
    };
  }
  function verify(versionInput) {
    try {
      var number = parseVersion(versionInput), paper = generate(number), errors = [];
      var totals = markingTotals(paper.answerSteps), distribution = { A: 0, B: 0, C: 0, D: 0 };
      var previous = number > 1 ? generate(number - 1) : null;
      var expectedAnswerSequence = number === 1 ? ANSWER_KEYS : answerSequenceForVersion(number);
      paper.questions.mc.forEach(function (question, index) {
        var answer = paper.answers['q' + (index + 1)], options = question[1];
        if (options.length !== 4 || new Set(options).size !== 4) errors.push('q' + (index + 1) + '-options');
        if (answer !== expectedAnswerSequence.charAt(index) ||
            options[LETTERS.indexOf(answer)] !== paper.params.mc[index].correctOption) {
          errors.push('q' + (index + 1) + '-key-position');
        }
        if (options.filter(function (option) { return option === paper.params.mc[index].correctOption; }).length !== 1) {
          errors.push('q' + (index + 1) + '-unique-correct-option');
        }
        var units = options.map(optionUnit);
        if (units.some(function (unit) { return unit !== units[0]; })) errors.push('q' + (index + 1) + '-option-units');
        if (number > 1 && options.some(function (option) {
          var matches = String(option).match(/\d+\.(\d+)/g) || [];
          return matches.some(function (decimal) { return decimal.split('.')[1].length > 2; });
        })) errors.push('q' + (index + 1) + '-option-decimal-places');
        distribution[answer] += 1;
      });
      if (Object.keys(distribution).some(function (letter) { return distribution[letter] !== 5; })) errors.push('answer-key-balance');
      if (number > 1) {
        var answerSequence = paper.questions.mc.map(function (_, index) { return paper.answers['q' + (index + 1)]; }).join('');
        var previousSequence = previous.questions.mc.map(function (_, index) { return previous.answers['q' + (index + 1)]; }).join('');
        if (answerSequence === ANSWER_KEYS || answerSequence === previousSequence) errors.push('answer-key-sequence-repeat');
      }
      if (totals.M !== 0 || totals.A !== 20 || paper.totalMarks !== 20) errors.push('mark-total');
      if (paper.paperPages.length !== 4 || paper.answerPages.length !== 3) errors.push('page-count');
      if (number > 1 && Object.keys(paper.params.variationTypes).some(function (key) {
        return paper.params.variationTypes[key] === previous.params.variationTypes[key];
      })) errors.push('variation-type-adjacent-repeat');
      var visibleQuestions = paper.questions.mc.map(function (question) { return question[0]; }).join(' ');
      var visibleAnswerSteps = paper.answerSteps.map(function (step) { return step.text; }).join(' ');
      if (/\+\+|\+−|\+-|--|−−/.test(visibleQuestions + ' ' + visibleAnswerSteps)) {
        errors.push('malformed-algebra-sign');
      }
      if (paper.answerSteps.some(function (step, stepIndex) {
        var finalQuestionStep = !paper.answerSteps[stepIndex + 1] ||
          paper.answerSteps[stepIndex + 1].question !== step.question;
        var markerCount = (String(step.text).match(/\/\//g) || []).length;
        return finalQuestionStep
          ? markerCount !== 1 || !/\/\/\s*$/.test(step.text) || step.mark !== '(1A)' || step.markLabel !== '— 1A'
          : markerCount !== 0 || Boolean(step.mark) || Boolean(step.markLabel);
      })) errors.push('answer-marker');
      var answerQuestionPages = Object.create(null);
      paper.answerPages.forEach(function (page, pageIndex) {
        (page.blocks || []).forEach(function (block) {
          if (block.kind !== 'answerStep' || block.question == null) return;
          if (!answerQuestionPages[block.question]) answerQuestionPages[block.question] = Object.create(null);
          answerQuestionPages[block.question][pageIndex] = true;
        });
      });
      if (Object.keys(answerQuestionPages).some(function (question) {
        return Object.keys(answerQuestionPages[question]).length !== 1;
      })) errors.push('answer-question-split-across-pages');
      if (number > 1) {
        var q13 = paper.params.mc[12], q14 = paper.params.mc[13], q15 = paper.params.mc[14], q16 = paper.params.mc[15];
        if (q14.girls !== q13.total - q13.boys) errors.push('q14-does-not-use-q13-data');
        if (q16.remaining !== q15.remaining) errors.push('q16-does-not-use-q15-remaining');
        if (!Number.isInteger(q13.boys) || !Number.isInteger(q14.answer) ||
            !paper.questions.mc[12][1].every(function (option) { return Number.isInteger(optionNumber(option)); }) ||
            !paper.questions.mc[13][1].every(function (option) { return Number.isInteger(optionNumber(option)); })) {
          errors.push('people-count-not-integer');
        }
        if (!Number.isInteger(paper.params.mc[19].answer) ||
            !paper.questions.mc[19][1].every(function (option) { return Number.isInteger(optionNumber(option)); })) {
          errors.push('item-count-not-integer');
        }
      }
      var q12Params = paper.params.mc[11], q12Stem = paper.questions.mc[11][0];
      var rectangle = q12Params.width !== undefined ? q12Params : null;
      if (!rectangle) {
        var sourceDimensions = q12Stem.match(/長比闊的\s*(\d+)\s*倍少\s*(\d+)\s*cm，周界為\s*(\d+)\s*cm/);
        if (sourceDimensions) {
          var multiplier = Number(sourceDimensions[1]), shorterBy = Number(sourceDimensions[2]);
          var perimeter = Number(sourceDimensions[3]), width = (perimeter / 2 + shorterBy) / (multiplier + 1);
          rectangle = { width: width, length: multiplier * width - shorterBy };
        }
      }
      if (!rectangle || !Number.isInteger(rectangle.width) || !Number.isInteger(rectangle.length) ||
          rectangle.length <= rectangle.width || rectangle.width <= 0) errors.push('q12-length-must-exceed-width');
      return { valid: errors.length === 0, version: paper.version, answers: paper.answers,
        marks: paper.marks, markingTotals: totals, answerKeyDistribution: distribution, reasons: errors };
    } catch (error) {
      return { valid: false, version: String(versionInput), answers: {}, marks: MARKS,
        markingTotals: { M: 0, A: 0 }, reasons: [error.message] };
    }
  }

  return { ID: ID, FIXED: { V1: FIXED_V1 }, MARKS: MARKS, MARKING: MARKING,
    generate: generate, verify: verify, parseVersion: parseVersion };
});
