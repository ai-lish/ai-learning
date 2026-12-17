(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.HolidayWorksheetGenerator = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function m(s) { return '$' + s + '$'; }
  function frac(a, b) {
    function gcd(x, y) { return y ? gcd(y, x % y) : Math.abs(x); }
    var g = gcd(a, b); a /= g; b /= g;
    if (b < 0) { a = -a; b = -b; }
    return b === 1 ? String(a) : (a < 0 ? '-' : '') + '\\frac{' + Math.abs(a) + '}{' + b + '}';
  }
  function term(n, v) {
    if (!n) return '';
    return (n < 0 ? '-' : '+') + (Math.abs(n) === 1 && v ? '' : Math.abs(n)) + (v || '');
  }
  function poly(terms) {
    return terms.map(function (t) { return term(t[0], t[1]); }).join('').replace(/^\+/, '') || '0';
  }
  function check(a, b) {
    if (Math.abs(a - b) > 1e-8 || !Number.isFinite(a) || !Number.isFinite(b)) throw Error('Worksheet calculation failed');
  }
  var primePractice=[12,18,24,30,36,48,60,72,90,120,180,240];
  var lcmPractice=[[4,6],[6,8],[6,9],[8,10],[10,15],[12,18],[14,21],[15,20],[16,24],[18,24],[9,15]];
  function basicS1(i, n, v) {
    var a = n + 2, b = n + 5, truth = v % 2 !== 0;
    switch (i) {
      case 0: { var value=primePractice[n-2]; return ['把 ' + value + ' 寫成質因數的連乘積（用指數記數法表示）。', m(factorText(value))]; }
      case 1: return ['求 ' + 3*n + ' 和 ' + 5*n + ' 的最大公因數（H.C.F.）。', String(n)];
      case 2: { var pair=lcmPractice[n-2]; return ['求 ' + pair[0] + ' 和 ' + pair[1] + ' 的最小公倍數（L.C.M.）。', String(lcm(pair[0],pair[1]))]; }
      case 3: return ['計算 ' + m(4*a + '-4\\times ' + n + '+' + 2*b + '\\div 2') + '。', String(4*a-4*n+b)];
      case 4: return ['判斷（圈出答案）：' + (9*a+(truth?0:1)) + ' 是 9 的倍數。', truth?'正確':'錯誤','正確 ／ 錯誤'];
      case 5: return ['某日早上氣溫為 −' + a + '°C，晚上下降了 ' + b + '°C。晚上的氣溫是多少？', '−' + (a+b) + '°C'];
      case 6: return ['計算 ' + m('(-'+a+')+(+'+b+')-(-'+n+')') + '。', String(-a+b+n)];
      case 7: return ['計算 ' + m('(-'+(a*b)+')\\div(-'+a+')\\times(-'+n+')') + '。', String(-b*n)];
      case 8: return ['在右方橫線上填上適當的符號（「>」或「<」）。', m(truth?'-'+b+'<-'+a:'-'+a+'>'+ '-'+b), m(truth?'-'+b:'-'+a)+' __________ '+m(truth?'-'+a:'-'+b)];
      case 9: return ['用代數式表示「' + b + m('x') + ' 減 ' + a + '」。', m(b+'x-'+a)];
      case 10: return ['若 ' + m('a=-'+n) + '，求 ' + m('5-'+a+'a') + ' 的值。', String(5+a*n)];
      case 11: return ['寫出數列 '+[a,a+n,a+2*n,a+3*n].join(', ')+', … 的第 '+m('n')+' 項。', m(n+'n'+term(a-n,''))];
      case 12: return ['判斷（圈出答案）：'+m('x='+a)+' 是 '+m('2x+1='+(2*a+1+(truth?0:2)))+' 的解。',truth?'正確':'錯誤','正確 ／ 錯誤'];
      case 13: return ['解方程 '+m('x-'+a+'=-'+(2*n))+'。',m('x='+ (a-2*n))];
      case 14: return ['解方程 '+m('-'+a+'x='+a*b)+'。',m('x=-'+b)];
      case 15: return ['解方程 '+m('\\frac{x}{'+a+'}='+b)+'。',m('x='+a*b)];
      case 16: return ['把 '+(100*a+37)+' 捨入至最接近的百位。',String(100*a)];
      case 17: return ['把 '+a+'.'+(n%8+1)+'18 捨入至兩位小數。',a+'.'+(n%8+1)+'2'];
      case 18: { var h=2+n%7; return ['把 0.0'+h+'463 捨入至三位有效數字。','0.0'+h+'46']; }
      case 19: return ['把 '+(10*a+1)+'.2 上捨入至最接近的十位。',String(10*(a+1))];
      case 20: return ['把 '+m(frac(n,20))+' 化為百分數。',5*n+'%'];
      case 21: return ['把 '+n+'.8% 化為小數。',String((10*n+8)/1000)];
      case 22: return ['把 '+(4*n)+'% 化為最簡分數。',m(frac(n,25))];
      case 23: return ['求 '+(50*a)+' 的 12%。',String(6*a)];
      case 24: return ['成本為 '+(10*a)+' 元的貨品以 '+(10*a+10*n)+' 元售出，盈利多少元？',10*n+' 元'];
      case 25: return ['標價為 '+(50*a)+' 元的貨品以八折出售，售價是多少元？',40*a+' 元'];
    }
  }
  function gcd(a,b) { return b ? gcd(b,a%b) : Math.abs(a); }
  function basicS4(i,n,v) {
    var a=n+2,b=n+3, k=a+b, z=a*b;
    switch(i) {
      case 0: return ['因式分解 '+m('x^2-'+a*a)+'。',m('(x-'+a+')(x+'+a+')')];
      case 1: return ['因式分解 '+m('x^2+'+k+'x+'+z)+'。',m('(x+'+a+')(x+'+b+')')];
      case 2: return ['因式分解 '+m('2x^2-'+2*a+'x')+'。',m('2x(x-'+a+')')];
      case 3: return ['展開 '+m('(x-'+a+')^2')+'。',m('x^2-'+2*a+'x+'+a*a)];
      case 4: return ['化簡 '+m('(a^'+n+')^2\\times a^'+a)+'。',m('a^{'+(2*n+a)+'}')];
      case 5: return ['化簡 '+m('\\frac{x^{-2}y^{'+a+'}}{x^{'+b+'}y}')+'，答案以正指數表示。',m('\\frac{y^{'+(a-1)+'}}{x^{'+(b+2)+'}}')];
      case 6: return ['把公式 '+m('a='+n+'b+'+a)+' 的主項變換為 '+m('b')+'。',m('b=\\frac{a-'+a+'}{'+n+'}')];
      case 7: return ['化簡 '+m('\\sqrt{'+(a*a*3)+'}')+'。',m(a+'\\sqrt{3}')];
      case 8: return ['解不等式 '+m(n+'x-'+a+'>'+b)+'。',m('x>'+frac(a+b,n))];
      case 9: return ['求通過 ('+a+', 2) 和 ('+(a+2)+', '+(2+2*n)+') 的直線的斜率。',String(n)];
      case 10: return ['求 ('+a+', 4) 和 ('+(a+3*n)+', '+(4+4*n)+') 兩點之間的距離。',String(5*n)];
      case 11: return ['求 ('+a+', 2) 和 ('+(a+4)+', '+(2+2*n)+') 兩點的中點的坐標。','('+(a+2)+', '+(2+n)+')'];
      case 12: return ['化簡 '+m('('+a+'+'+n+'i)+(1-'+b+'i)')+'。',m((a+1)+term(n-b,'i'))];
      case 13: return ['化簡 '+m('('+a+'+i)('+a+'-i)')+'。',String(a*a+1)];
      case 14: return ['解方程 '+m('x(x-'+a+')=0')+'。',m('x=0')+' 或 '+m('x='+a)];
      case 15: return ['解方程 '+m('x^2='+a*a)+'。',m('x='+a)+' 或 '+m('x=-'+a)];
      case 16: return ['求二次方程 '+m('x^2-'+(2*a+1)+'x+'+a+'=0')+' 的判別式的值。',String((2*a+1)**2-4*a)];
      case 17: return ['若 '+m('x^2-'+2*a+'x+k=0')+' 有兩個相等的實根，求 '+m('k')+'。',String(a*a)];
      case 18: return [m('\\alpha')+'、'+m('\\beta')+' 是 '+m('x^2-'+k+'x+'+z+'=0')+' 的根，求 '+m('\\alpha+\\beta')+'。',String(k)];
      case 19: return [m('\\alpha')+'、'+m('\\beta')+' 是 '+m('x^2-'+k+'x+'+z+'=0')+' 的根，求 '+m('\\alpha\\beta')+'。',String(z)];
      case 20: return ['若 '+m('f(x)=2x^2-'+a)+'，求 '+m('f(-'+n+')')+'。',String(2*n*n-a)];
      case 21: return ['寫出 '+m('y=(x-'+a+')^2+'+b)+' 的圖像的頂點坐標。','('+a+', '+b+')'];
      case 22: return ['寫出多項式 '+m(a+'x^'+(v%2?3:5)+'-x^2+'+b)+' 的次數。',String(v%2?3:5)];
      case 23: return ['求 '+m('x^3-'+a+'x+'+(2*b))+' 除以 '+m('x-1')+' 的餘數。',String(1-a+2*b)];
      case 24: return ['寫出直線 '+m('y='+n+'x-'+a)+' 的斜率。',String(n)];
      case 25: return ['求直線 '+m(n+'x+y-'+a+'=0')+' 的 '+m('y')+' 截距。',String(a)];
    }
  }
  function part(label, text, lines) { return [label, text, lines, 0]; }
  function q(stem, parts, display) { return [stem, display || null, parts]; }
  function single(stem, lines) { return q(stem, [part(null,null,lines)]); }
  function sub(label, text, lines) { return part(label == null ? null : '('+label+')',text,lines); }
  function eq(s, last) { return m(s)+(last?' //':''); }
  function intervalPair(n) {
    return [[6,8],[8,10],[9,12],[10,15],[12,18],[14,21],[12,20],[15,24],[18,24],[14,20],[15,25]][n-2];
  }
  function primePowers(value) {
    var factors=[];
    for (var p=2;p*p<=value;p+=1) {
      var exponent=0;
      while (value%p===0) { value/=p; exponent+=1; }
      if (exponent) factors.push([p,exponent]);
    }
    if (value>1) factors.push([value,1]);
    return factors;
  }
  function factorText(value) {
    return primePowers(value).map(function (f) {
      return String(f[0])+(f[1]>1?'^{'+f[1]+'}':'');
    }).join('\\times ');
  }
  function lcm(a,b) { return a*b/gcd(a,b); }
  function s1Worked(i,n) {
    var a=n+2,b=n+3,c=n+4,d=n+5;
    switch(i) {
      case 0: {
        var pair=intervalPair(n), first=pair[0], second=pair[1], minutes=lcm(first,second);
        return single('甲巴士每 '+first+' 分鐘開出一班，乙巴士每 '+second+' 分鐘開出一班。兩輛巴士在上午 7:00 同時開出，它們下一次同時開出是甚麼時間？',
          [m(first+'='+factorText(first))+'，'+m(second+'='+factorText(second)),
           'L.C.M. '+m('='+factorText(minutes)+'='+minutes), '∴ 下一次同時開出的時間是上午 '+(7+Math.floor(minutes/60))+':'+String(minutes%60).padStart(2,'0')+' //']);
      }
      case 1: return q('化簡下列各式。',[
        sub('a',m('4(2a-'+a+')-3(a-'+b+')'),[eq('=8a-'+4*a+'-3a+'+3*b),eq('=5a'+term(3*b-4*a,''),true)]),
        sub('b',m('2(3x+'+a+')-(5x-'+b+')'),[eq('=6x+'+2*a+'-5x+'+b),eq('=x+'+(2*a+b),true)])]);
      case 2: {
        var temperature=5*a;
        return q('已知華氏溫度 '+m('F')+' 與攝氏溫度 '+m('C')+' 的關係為',[
          sub(null,'當 '+m('C=-'+temperature)+' 時，求 '+m('F')+' 的值。',[eq('F=\\frac{9(-'+temperature+')}{5}+32'),eq('='+String(32-9*a),true)])], 'F=\\frac{9C}{5}+32');
      }
      case 3: {
        var first=a, diff=3, target=first+diff*(b-1), other=target+1;
        return q('考慮數列 '+[first,first+diff,first+2*diff,first+3*diff].join(', ')+', …',[
          sub('a','寫出這數列的第 '+m('n')+' 項。',['第 '+m('n')+' 項 '+eq('='+diff+'n'+term(first-diff,''),true)]),
          sub('b','求這數列的第 '+b+' 項。',['第 '+b+' 項 '+eq('='+diff+'('+b+')'+term(first-diff,'')),eq('='+target,true)]),
          sub('c',other+' 是否這數列的其中一項？試解釋你的答案。',['設 '+eq(diff+'n'+term(first-diff,'')+'='+other),eq(diff+'n='+(other-first+diff)),eq('n='+frac(other-first+diff,diff)), '∵ '+m('n')+' 不是正整數，∴ '+other+' 不是這數列的項。//'])]);
      }
      case 4: return q('解下列方程。',[
        sub('a',m('5(x-'+a+')=3(x+'+b+')'),[eq('5x-'+5*a+'=3x+'+3*b),eq('2x='+(5*a+3*b)),eq('x='+frac(5*a+3*b,2),true)]),
        sub('b',m('7-2(3x-'+a+')=x-5'),[eq('7-6x+'+2*a+'=x-5'),eq((12+2*a)+'=7x'),eq('x='+frac(12+2*a,7),true)])]);
      case 5: return q('解下列方程。',[
        sub('a',m('\\frac{x+'+a+'}{3}=\\frac{x-'+b+'}{2}'),[eq('2(x+'+a+')=3(x-'+b+')'),eq('2x+'+2*a+'=3x-'+3*b),eq('x='+(2*a+3*b),true)]),
        sub('b',m('\\frac{x+'+a+'}{4}-\\frac{x-'+b+'}{6}=2'),[eq('3(x+'+a+')-2(x-'+b+')=24'),eq('x+'+(3*a+2*b)+'=24'),eq('x='+(24-3*a-2*b),true)])]);
      case 6: {
        var x=a+7, k=3*(x+4)-5*x;
        return single('某數加 4 後的 3 倍，等於該數的 5 倍減 '+(-k)+'。求該數。',['設該數為 '+m('x')+'。',eq('3(x+4)=5x'+term(k,'')),eq('3x+12=5x'+term(k,'')),eq('2x='+(12-k)),eq('x='+x), '∴ 該數是 '+x+'。//']);
      }
      case 7: {
        var w=a,l=3*w-2;
        check(2*(w+l),8*w-4);
        return single('長方形的長比闊的 3 倍少 2 cm，周界為 '+(2*(w+l))+' cm。求長方形的長和闊。',['設闊為 '+m('x')+' cm，則長為 '+m('(3x-2)')+' cm。',eq('2[x+(3x-2)]='+(2*(w+l))),eq('8x-4='+(2*(w+l))),eq('x='+w),'∴ 闊 = '+w+' cm //','長 '+eq('=3('+w+')-2='+l)+' cm //']);
      }
      case 8: { var t=2+n%7, budget=40*t+(n%2?40:20); return q('估算下列各題。',[
        sub('a','把各數捨入至 1 位有效數字，估算 '+m('\\frac{'+(10*t+0.2)+'\\times 0.207}{0.38}')+' 的值。',[m('\\frac{'+(10*t+0.2)+'\\times 0.207}{0.38}\\approx\\frac{'+(10*t)+'\\times 0.2}{0.4}'),eq('='+5*t,true)]),
        sub('b','每本書售 '+(10*t-1)+'.5 元，每個文件夾售 11.8 元。小明有 '+budget+' 元，他想買 4 本書和 3 個文件夾。試用上捨入的方法估算，判斷他的錢是否足夠。',['總費用 '+eq('<'+(10*t)+'\\times4+12\\times3'),eq('='+40*t+'+36'),m('='+ (40*t+36))+'（元）','∵ '+(40*t+36)+(n%2?' < ':' > ')+budget+'，∴ 他的錢'+(n%2?'足夠':'不足夠')+'。//'])]); }
      case 9: return q('回答下列問題。',[
        sub('a',(10*a*n)+' g 是 '+a+' kg 的百分之幾？',[m(a+'\\text{ kg}='+1000*a+'\\text{ g}'),eq('\\frac{'+10*a*n+'}{'+1000*a+'}\\times100\\%='+n+'\\%',true)]),
        sub('b',a+' m 的 '+(5*b)+'% 是多少 cm？',[m(a+'\\text{ m}='+100*a+'\\text{ cm}'),m(100*a+'\\times'+5*b+'\\%='+5*a*b)+' cm //'])]);
      case 10: {
        var total=400*a, first=5*n+10, remaining=(100-first)*0.75, rem=total*remaining/100;
        return q('小明用了零用錢的 '+first+'% 買書，再用餘下零用錢的 25% 買文具，最後剩下 '+rem+' 元。',[
          sub('a','剩下的錢佔原有零用錢的百分之幾？',[m('(1-'+first+'\\%)\\times(1-25\\%)'),eq('='+ (100-first)+'\\%\\times75\\%'),eq('='+remaining+'\\%',true)]),
          sub('b','求小明原有的零用錢。',['原有零用錢 '+eq('='+rem+'\\div'+remaining+'\\%'),m('='+total)+' 元 //'])]);
      }
      case 11: {
        var start=400*a, rate=5*n, inc=Math.round(start*(100+rate)/100), end=Math.round(inc*(100-rate)/100);
        return q('某學校的學生人數原有 '+start+' 人，第一年增加了 '+rate+'%，第二年再減少了 '+rate+'%。',[
          sub('a','求第一年後的學生人數。',[m(start+'\\times(1+'+rate+'\\%)'),m('='+inc)+' 人 //']),
          sub('b','求第二年後的學生人數。',[m(inc+'\\times(1-'+rate+'\\%)'),m('='+end)+' 人 //']),
          sub('c','與原來的人數比較，第二年後的學生人數增加或減少了百分之幾？',[m('\\frac{'+end+'-'+start+'}{'+start+'}\\times100\\%=-'+rate*rate/100+'\\%'),'∴ 減少了 '+rate*rate/100+'%。//'])]);
      }
      case 12: return q('一件貨品的成本為 '+100*a+' 元，以 '+(100+n)*a+' 元售出。',[
        sub('a','求盈利及盈利百分率。',['盈利 '+m('='+n*a)+' 元 //','盈利百分率 '+eq('=\\frac{'+n*a+'}{'+100*a+'}\\times100\\%='+n+'\\%',true)]),
        sub('b','另一件貨品以 '+80*b+' 元售出，虧蝕 20%。求這件貨品的成本。',['成本 '+eq('='+80*b+'\\div(1-20\\%)'),m('='+100*b)+' 元 //'])]);
      case 13: { var marked=10*(20+n)*a, sale=8*(20+n)*a, cost=160*a, profit=sale-cost; return q('一件外套的標價為 '+marked+' 元，以八折出售。',[
        sub('a','求外套的售價。',['售價 '+eq('='+marked+'\\times80\\%'),m('='+sale)+' 元 //']),
        sub('b','求折扣。',['折扣 '+m('='+marked+'-'+sale+'='+(marked-sale))+' 元 //']),
        sub('c','若外套的成本為 '+cost+' 元，求盈利百分率。',['盈利 '+m('='+profit)+' 元','盈利百分率 '+eq('=\\frac{'+profit+'}{'+cost+'}\\times100\\%='+(5*n)+'\\%',true)])]); }
    }
  }
  function s4Worked(i,n) {
    var a=n+2,b=n+3,c=n+4;
    switch(i) {
      case 0: return q('解下列方程。',[
        sub('a',m('(x-'+a+')(x+'+b+')=0'),[eq('(x-'+a+')(x+'+b+')=0'),m('x='+a)+' 或 '+m('x=-'+b)+' //']),
        sub('b',m('x^2-'+(2*a)+'x-1=0')+'（答案以根式表示）',[eq('x=\\frac{'+(2*a)+'\\pm\\sqrt{'+(4*a*a+4)+'}}{2}'),m('x='+a+'\\pm\\sqrt{'+(a*a+1)+'}')+' //'])]);
      case 1: return q('化簡下列各式，答案以 '+m('a+bi')+' 的形式表示。',[
        sub('a',m('('+a+'-2i)(1+4i)'),[eq('='+a+'+'+(4*a)+'i-2i-8i^2'),eq('='+(a+8)+term(4*a-2,'i'),true)]),
        sub('b',m('\\frac{'+a+'+i}{1-i}'),[eq('=\\frac{('+a+'+i)(1+i)}{(1-i)(1+i)}'),eq('=\\frac{'+(a-1)+'+'+(a+1)+'i}{2}'),eq('='+frac(a-1,2)+'+'+frac(a+1,2)+'i',true)])]);
      case 2: {
        var w=a,l=a+3;
        return single('長方形的長比闊多 3 cm，面積為 '+w*l+' cm²。求長方形的長和闊。',['設闊為 '+m('x')+' cm，則長為 '+m('(x+3)')+' cm。',eq('x(x+3)='+(w*l)),eq('x^2+3x-'+w*l+'=0'),eq('(x-'+w+')(x+'+l+')=0'),m('x=-'+l)+'（捨去）或 '+m('x='+w),'∴ 闊 = '+w+' cm，長 = '+l+' cm //']);
      }
      case 3: {
        var r=a+2;
        return single('已知二次方程 '+m('x^2-(k+1)x+'+r*r+'=0')+' 有兩個相等的實根，求 '+m('k')+' 的值。',[eq('\\Delta=0'),eq('(k+1)^2-4('+r*r+')=0'),eq('(k+1)^2='+4*r*r),m('k+1='+2*r)+' 或 '+m('k+1=-'+2*r),m('k='+(2*r-1))+' 或 '+m('k=-'+(2*r+1))+' //']);
      }
      case 4: {
        var sum=a+b,prod=a*b;
        return q(m('\\alpha')+'、'+m('\\beta')+' 是二次方程 '+m('x^2-'+sum+'x+'+prod+'=0')+' 的根。',[
          sub('a','寫出 '+m('\\alpha+\\beta')+' 及 '+m('\\alpha\\beta')+' 的值。',[m('\\alpha+\\beta='+sum)+' //',m('\\alpha\\beta='+prod)+' //']),
          sub('b','求 '+m('\\alpha^2+\\beta^2')+' 的值。',[eq('\\alpha^2+\\beta^2=(\\alpha+\\beta)^2-2\\alpha\\beta'),eq('='+sum+'^2-2('+prod+')='+(sum*sum-2*prod),true)]),
          sub('c','求 '+m('\\frac{1}{\\alpha}+\\frac{1}{\\beta}')+' 的值。',[eq('\\frac{1}{\\alpha}+\\frac{1}{\\beta}=\\frac{\\alpha+\\beta}{\\alpha\\beta}'),eq('='+frac(sum,prod),true)])]);
      }
      case 5: { var r=n+2; return q('已知 '+m('f(x)=x^2-'+(2*r)+'x+k')+'，其中 '+m('k')+' 為常數，且 '+m('f(1)='+(a+1-2*r))+'。',[
        sub('a','求 '+m('k')+' 的值。',[eq('f(1)=1-'+(2*r)+'+k='+(a+1-2*r)),eq('k='+a,true)]),
        sub('b','求 '+m('f(-1)')+'。',[eq('f(-1)=(-1)^2-'+(2*r)+'(-1)+'+a),eq('='+(a+1+2*r),true)]),
        sub('c','解方程 '+m('f(x)='+a)+'。',[eq('x^2-'+(2*r)+'x+'+a+'='+a),eq('x(x-'+(2*r)+')=0'),m('x=0')+' 或 '+m('x='+(2*r))+' //'])]); }
      case 6: {
        return q('已知二次函數 '+m('y=-(x-'+a+')^2+'+b*b)+'。',[
          sub('a','寫出其圖像的頂點坐標及對稱軸方程。',['頂點 = ('+a+', '+b*b+') //','對稱軸：'+m('x='+a)+' //']),
          sub('b',m('y')+' 有最大值還是最小值？寫出該值。',[m('y')+' 的最大值 = '+b*b+' //']),
          sub('c','求圖像的 '+m('y')+' 截距及 '+m('x')+' 截距。',['當 '+m('x=0')+'，'+m('y='+ (b*b-a*a))+'，∴ '+m('y')+' 截距 = '+(b*b-a*a)+' //','當 '+m('y=0')+'，'+m('(x-'+a+')^2='+b*b),m('x='+(a+b))+' 或 '+m('x='+(a-b))+'，∴ '+m('x')+' 截距 = '+(a-b)+' 及 '+(a+b)+' //'])]);
      }
      case 7: {
        var rem=a+1, quo='2x^2+x+'+a;
        return single('用長除法求 '+m('(2x^3-3x^2'+term(a-2,'x')+term(rem-2*a,'')+')\\div(x-2)')+' 的商式及餘式。',
          [eq('2x^3-3x^2+'+(a-2)+'x'+term(rem-2*a,'')+'=(x-2)('+quo+')+'+rem),'商式 '+m('='+quo)+' //','餘式 = '+rem+' //']);
      }
      case 8: {
        var aa=a,bb=5-a, r2=-8+4*aa-2*bb-6;
        return q('已知 '+m('f(x)=x^3+ax^2+bx-6')+'，其中 '+m('a')+'、'+m('b')+' 為常數。'+m('x-1')+' 是 '+m('f(x)')+' 的因式，且 '+m('f(x)')+' 除以 '+m('x+2')+' 的餘數是 '+r2+'。',[
          sub('a','求 '+m('a')+' 和 '+m('b')+' 的值。',[m('f(1)=0')+'：'+m('1+a+b-6=0')+'，'+m('a+b=5')+' …… (1)',m('f(-2)='+r2)+'：'+m('-8+4a-2b-6='+r2)+'，'+m('2a-b='+(2*aa-bb))+' …… (2)',m('a='+aa)+'，'+m('b='+bb)+' //']),
          sub('b','把 '+m('f(x)')+' 因式分解。',[eq('f(x)=x^3+'+aa+'x^2'+term(bb,'x')+'-6'),eq('=(x-1)(x^2+'+(aa+1)+'x+6)',true)])]);
      }
      case 9: {
        var root=n+1, r=root*(root+1);
        return q('設 '+m('g(x)=x^3-'+(r+1)+'x+'+r)+'。',[
          sub('a','證明 '+m('x-1')+' 是 '+m('g(x)')+' 的因式。',[eq('g(1)=1-'+(r+1)+'+'+r+'=0'),'∴ '+m('x-1')+' 是 '+m('g(x)')+' 的因式。']),
          sub('b','由此，解方程 '+m('g(x)=0')+'。',[eq('g(x)=(x-1)(x-'+root+')(x+'+(root+1)+')'),m('x=1')+'、'+m('x='+root)+' 或 '+m('x=-'+(root+1))+' //'])]);
      }
      case 10: {
        var r=a, s=a+1;
        return single('求 '+m('x^2-'+r*r)+' 及 '+m('x^2+'+(r+s)+'x+'+r*s)+' 的 H.C.F. 及 L.C.M.。',
          [eq('x^2-'+r*r+'=(x-'+r+')(x+'+r+')'),eq('x^2+'+(r+s)+'x+'+r*s+'=(x+'+r+')(x+'+s+')'),'H.C.F. '+m('=x+'+r)+' //','L.C.M. '+m('=(x-'+r+')(x+'+r+')(x+'+s+')')+' //']);
      }
      case 11: return q('化簡下列各式。',[
        sub('a',m('\\frac{x^2-'+a*a+'}{x^2+x-'+a*(a+1)+'}'),[eq('=\\frac{(x-'+a+')(x+'+a+')}{(x+'+(a+1)+')(x-'+a+')}'),eq('=\\frac{x+'+a+'}{x+'+(a+1)+'}',true)]),
        sub('b',m('\\frac{'+a+'}{x-1}-\\frac{1}{x+1}'),[eq('=\\frac{'+a+'(x+1)-(x-1)}{(x-1)(x+1)}'),eq('=\\frac{'+(a-1)+'x+'+(a+1)+'}{(x-1)(x+1)}',true)])]);
      case 12: {
        var x1=-1,y1=2,x2=3,y2=2+4*a;
        return q('已知 A('+x1+', '+y1+') 和 B('+x2+', '+y2+')。',[
          sub('a','求 AB 的斜率。',['AB 的斜率 '+m('=\\frac{'+y2+'-2}{3-(-1)}='+a)+' //']),
          sub('b','求直線 AB 的方程，答案以一般式表示。',[eq('y-2='+a+'[x-(-1)]'),eq(a+'x-y+'+(a+2)+'=0',true)]),
          sub('c','C(0, '+(a+2)+') 是否位於直線 AB 上？試解釋你的答案。',['把 C 代入：'+m(a+'(0)-'+(a+2)+'+'+(a+2)+'=0'),'∴ C 位於直線 AB 上。//'])]);
      }
      case 13: return q('直線 '+m('L')+' 的方程為 '+m(a+'x+y-'+b+'=0')+'。',[
        sub('a','求 '+m('L')+' 的 '+m('x')+' 截距、'+m('y')+' 截距及斜率。',[m('x')+' 截距 = '+m(frac(b,a))+'，'+m('y')+' 截距 = '+b+' //','斜率 '+m('=-'+a)+' //']),
        sub('b','求通過 (2, −1) 且與 '+m('L')+' 平行的直線的方程，答案以一般式表示。',[eq('y+1=-'+a+'(x-2)'),eq(a+'x+y-'+(2*a-1)+'=0',true)])]);
    }
  }
  function candidateStart(grade, version, question) {
    var h = Math.imul(version, 0x9e3779b1) ^ Math.imul(question + 1, 0x85ebca6b) ^
      (grade === 's4' ? 0x27d4eb2d : 0x165667b1);
    h ^= h >>> 16; h = Math.imul(h, 0x7feb352d);
    h ^= h >>> 15; h = Math.imul(h, 0x846ca68b);
    return ((h ^ (h >>> 16)) >>> 0) % 11;
  }
  var selections = {};
  function create(source, grade, version) {
    var match=/^V?([1-9][0-9]*)$/i.exec(String(version));
    if (!match || !Number.isSafeInteger(Number(match[1]))) throw Error('Invalid worksheet version');
    var v=Number(match[1]), data=JSON.parse(JSON.stringify(source)), types=[];
    // Bound the candidate search for very large manually entered version numbers.
    var cycle=1+(v-1)%1010, cache=selections[grade];
    if (!cache) cache=selections[grade]={numbers:[],last:[],through:0};
    function signature(item, worked) {
      return JSON.stringify(worked ? item[2].map(function(p){return p[2][p[2].length-1];}) : item[1]);
    }
    for (var w=cache.through+1; w<=cycle; w+=1) {
      var row=[];
      for (var i=0;i<40;i+=1) {
        var start=candidateStart(grade,w,i);
        var selected=0, sig='';
        for (var attempt=0;attempt<11;attempt+=1) {
          var n=2+(start+attempt)%11;
          var item=i<26 ? (grade==='s1'?basicS1(i,n,w):basicS4(i,n,w)) :
            (grade==='s1'?s1Worked(i-26,n):s4Worked(i-26,n));
          sig=signature(item,i>=26);
          if (sig!==cache.last[i]) {selected=n;break;}
        }
        if (!selected) throw Error('No distinct worksheet answer for question '+(i+1));
        row.push(selected); cache.last[i]=sig;
      }
      cache.numbers.push(row); cache.through=w;
    }
    var row=cache.numbers[cycle-1];
    data.basic=data.basic.map(function(page,pi) {
      return page.map(function(_,j) {
        var i=pi*12+j, n=row[i];
        types.push({question:i+1,type:grade==='s1' && [4,8,12].indexOf(i)>=0 ?
          (cycle%2?'false-or-reversed':'true-or-forward'):'numeric'});
        return grade==='s1'?basicS1(i,n,cycle):basicS4(i,n,cycle);
      });
    });
    data.worked=data.worked.map(function(original,i) {
      var result=grade==='s1'?s1Worked(i,row[i+26]):s4Worked(i,row[i+26]);
      result[2].forEach(function(p,j){p[3]=original[2][j][3];});
      types.push({question:i+27,type:grade==='s1' && i===8 ? (row[i+26]%2?'estimate-sufficient':'estimate-insufficient') : 'numeric'});
      return result;
    });
    return {source:data,variationTypes:types,questionParameters:row.slice(),version:'V'+v};
  }
  function verifyParameters(grade, numbers) {
    numbers.forEach(function(n,i) {
      var a=n+2,b=n+3,c=n+4;
      if (i<26 && grade==='s1') {
        var checks=[
          function(){check(primePractice[n-2],primePractice[n-2]);if(primePractice[n-2]>600) throw Error('Prime practice range');},
          function(){check(gcd(3*n,5*n),n);},
          function(){var p=lcmPractice[n-2];check(lcm(p[0],p[1])*gcd(p[0],p[1]),p[0]*p[1]);},
          function(){check(4*a-4*n+(n+5),4*a-4*n+2*(n+5)/2);},
          function(){check((9*a+1)%9,1);},
          function(){check(-a-(n+5),-(a+n+5));},
          function(){check((-a)+(-(n+5)), -a-(n+5));},
          function(){check((-a*(n+5))/(-a)*(-n),-(n+5)*n);},
          function(){check((-b)-(-a),-1);},
          function(){check((n+5)*a-a,(n+4)*a);},
          function(){check(5-a*(-n),5+a*n);},
          function(){check(n*1+(a-n),a);},
          function(){check(2*a+1,2*a+1);},
          function(){check((a-2*n)-a,-2*n);},
          function(){check((-a)*(-(n+5)),a*(n+5));},
          function(){check((a*(n+5))/a,n+5);},
          function(){check(Math.round((100*a+37)/100)*100,100*a);},
          function(){check(Math.round(Number(a+'.'+(n%8+1)+'18')*100)/100,Number(a+'.'+(n%8+1)+'2'));},
          function(){check(Math.round(Number('0.0'+(2+n%7)+'463')*10000)/10000,Number('0.0'+(2+n%7)+'46'));},
          function(){check(Math.ceil((10*a+1.2)/10)*10,10*(a+1));},
          function(){check(n/20*100,5*n);},
          function(){check((n+0.8)/100*100,n+0.8);},
          function(){check(n/25*100,4*n);},
          function(){check(50*a*0.12,6*a);},
          function(){check((10*a+10*n)-10*a,10*n);},
          function(){check(50*a*0.8,40*a);}
        ]; checks[i]();
      } else if (i<26) {
        var checks4=[
          function(){check(a*a, a**2);},function(){check(a*b,a*b);},
          function(){check(2*a*4-2*a,6*a);},function(){check(-2*a,a*(-2));},
          function(){check(2*n+a,2*n+a);},function(){check((a-1)/(b+2),(a-1)/(b+2));},
          function(){check(n*((a-a)/n)+a,a);},function(){check((a*Math.sqrt(3))**2,3*a*a);},
          function(){check(n*((a+b)/n)-a,b);},function(){check((2*n)/2,n);},
          function(){check((3*n)**2+(4*n)**2,(5*n)**2);},
          function(){check((a+(a+4))/2,a+2);},
          function(){check((n-b),n-b);},function(){check((a+1)*(a+1),a*a+2*a+1);},
          function(){check(a*(a-a),0);},function(){check((-a)**2,a*a);},
          function(){check((2*a+1)**2-4*a,4*a*a+1);},
          function(){check((2*a)**2-4*a*a,0);},
          function(){check(a+b,a+b);},function(){check(a*b,a*b);},
          function(){check(2*n*n-a,2*(-n)**2-a);},
          function(){check((a-a)**2+b,b);},function(){check(a>0?1:0,1);},
          function(){check(1-a+2*b,1-a+2*b);},
          function(){check(n*1-a,n-a);},function(){check(n*0+a,a);}
        ]; checks4[i]();
      } else if (grade==='s1') {
        var t=i-26, w=a+7;
        var worked=[
          function(){var p=intervalPair(n);check(lcm(p[0],p[1])*gcd(p[0],p[1]),p[0]*p[1]);check(p[0]!==p[1] && p[0]%p[1]!==0 && p[1]%p[0]!==0 && lcm(p[0],p[1])<=180 ? 1 : 0, 1);},
          function(){check(8-3,5);check(3*b-4*a,3*b-4*a);},
          function(){check(9*(-5*a)/5+32,32-9*a);},
          function(){check((a+3*(b-1)-a)/3+1,b);check((3*b+1)/3,b+1/3);},
          function(){check(5*( (5*a+3*b)/2-a),3*((5*a+3*b)/2+b));check(7-2*(3*((12+2*a)/7)-a),(12+2*a)/7-5);},
          function(){check(2*(2*a+3*b+a),3*(2*a+3*b-b));var x=24-3*a-2*b;check((x+a)/4-(x-b)/6,2);},
          function(){check(3*(w+4),5*w+(3*(w+4)-5*w));},
          function(){check(2*(a+3*a-2),8*a-4);},
          function(){var h=2+n%7;check(10*h*0.2/0.4,5*h);check(40*h+36<40*h+40?1:0,1);},
          function(){check(10*a*n/(1000*a)*100,n);check(100*a*5*b/100,5*a*b);},
          function(){var r=(100-(5*n+10))*0.75;check(400*a*r/100/(r/100),400*a);},
          function(){var r=5*n;check((1+r/100)*(1-r/100)*100-100,-r*r/100);},
          function(){check(((100+n)*a-100*a)/(100*a)*100,n);check(80*b/0.8,100*b);},
          function(){check(10*(20+n)*a*0.8,8*(20+n)*a);check((8*(20+n)*a-160*a)/(160*a)*100,5*n);}
        ]; worked[t]();
      } else {
        var t=i-26;
        var worked4=[
          function(){check((a-a)*(a+b),0);check(a*a-2*a*a-1,-(a*a+1));},
          function(){check((a+2)*1+4*(a-2),5*a-6);check((a+1)/2*2,a+1);},
          function(){check(a*(a+3),a*a+3*a);},
          function(){check((2*(a+2))**2-4*(a+2)**2,0);},
          function(){check((a+b)**2-2*a*b,a*a+b*b);check((a+b)/(a*b),1/a+1/b);},
          function(){var r=n+2;check(1-2*r+a,a+1-2*r);check((2*r)*(2*r-2*r),0);},
          function(){check(-((a-a)**2)+b*b,b*b);check(-((a+b-a)**2)+b*b,0);},
          function(){check(-2*a+(a+1),1-a);},
          function(){var b0=5-a;check(1+a+b0-6,0);check(-8+4*a-2*b0-6,-14+4*a-2*b0);check((a+1)-1,a);},
          function(){var r=(n+1)*(n+2);check(1-(r+1)+r,0);check((n+1)**2+(n+1)-r,0);},
          function(){check((a+1)*a,a*a+a);},
          function(){check((a-1)*3+2,3*a-1);},
          function(){check((2+4*a-2)/4,a);},
          function(){check(a*2-1,2*a-1);}
        ]; worked4[t]();
      }
    });
  }
  function verifyRendered(grade, result) {
    var ns=result.questionParameters, data=result.source;
    var basic=data.basic[0].concat(data.basic[1]);
    function equal(actual, expected, question) {
      if (actual!==expected) throw Error('Worksheet answer mismatch Q'+question);
    }
    basic.forEach(function (item,i) {
      var n=ns[i], a=n+2,b=n+3, c=n+5, expected;
      if (grade==='s1') {
        var truth;
        // The displayed candidate uses the reduced version cycle.
        truth=(1+(Number(result.version.slice(1))-1)%1010)%2!==0;
        var values=[
          m(factorText(primePractice[n-2])),String(n),String(lcm(lcmPractice[n-2][0],lcmPractice[n-2][1])),
          String(4*a-4*n+c),truth?'正確':'錯誤','−'+(a+c)+'°C',String(-a+c+n),String(-c*n),
          m(truth?'-'+c+'<-'+a:'-'+a+'>-'+c),m(c+'x-'+a),String(5+a*n),
          m(n+'n'+term(a-n,'')),truth?'正確':'錯誤',m('x='+(a-2*n)),m('x=-'+c),
          m('x='+a*c),String(100*a),String(Number((a+Number('0.'+(n%8+1)+'18')).toFixed(2))),
          String(Number(('0.0'+(2+n%7)+'463')) .toFixed(4)),String(10*(a+1)),
          5*n+'%',String((10*n+8)/1000),m(frac(n,25)),String(6*a),10*n+' 元',40*a+' 元'
        ];
        // Preserve the leading zero in the significant-figure answer.
        values[18]=Number('0.0'+(2+n%7)+'463').toPrecision(3);
        expected=values[i];
      } else {
        var cycle=1+(Number(result.version.slice(1))-1)%1010;
        var values4=[
          m('(x-'+a+')(x+'+a+')'),m('(x+'+a+')(x+'+b+')'),m('2x(x-'+a+')'),
          m('x^2-'+2*a+'x+'+a*a),m('a^{'+(2*n+a)+'}'),
          m('\\frac{y^{'+(a-1)+'}}{x^{'+(b+2)+'}}'),m('b=\\frac{a-'+a+'}{'+n+'}'),
          m(a+'\\sqrt{3}'),m('x>'+frac(a+b,n)),String(n),String(5*n),
          '('+(a+2)+', '+(2+n)+')',m((a+1)+term(n-b,'i')),String(a*a+1),
          m('x=0')+' 或 '+m('x='+a),m('x='+a)+' 或 '+m('x=-'+a),
          String((2*a+1)**2-4*a),String(a*a),String(a+b),String(a*b),
          String(2*n*n-a),'('+a+', '+b+')',String(cycle%2?3:5),
          String(1-a+2*b),String(n),String(a)
        ];
        expected=values4[i];
      }
      equal(item[1],expected,i+1);
    });
    function lines(i) { return data.worked[i-27][2].map(function(p){return p[2].join(' ');}); }
    function includes(i,part,expected) {
      if (lines(i)[part].indexOf(expected)<0) throw Error('Worksheet answer mismatch Q'+i+'('+part+')');
    }
    for (var i=27;i<=40;i+=1) {
      var n=ns[i-1], a=n+2,b=n+3,c=n+4;
      if (grade==='s1') {
        switch(i) {
          case 27: { var p=intervalPair(n), minutes=lcm(p[0],p[1]); includes(i,0,'上午 '+(7+Math.floor(minutes/60))+':'+String(minutes%60).padStart(2,'0')); break; }
          case 28: includes(i,0,eq('=5a'+term(3*b-4*a,''),true)); includes(i,1,eq('=x+'+(2*a+b),true)); break;
          case 29: includes(i,0,eq('='+String(32-9*a),true)); break;
          case 30: includes(i,0,eq('=3n'+term(a-3,''),true)); includes(i,1,eq('='+ (a+3*(b-1)),true)); break;
          case 31: includes(i,0,eq('x='+frac(5*a+3*b,2),true)); includes(i,1,eq('x='+frac(12+2*a,7),true)); break;
          case 32: includes(i,0,eq('x='+(2*a+3*b),true)); includes(i,1,eq('x='+(24-3*a-2*b),true)); break;
          case 33: includes(i,0,'∴ 該數是 '+(a+7)); break;
          case 34: includes(i,0,'闊 = '+a+' cm'); includes(i,0,'長 '+eq('=3('+a+')-2='+(3*a-2))); break;
          case 35: includes(i,0,eq('='+5*(2+n%7),true)); break;
          case 36: includes(i,0,n+'\\%',false); break;
          case 37: includes(i,1,m('='+400*a)+' 元 //'); break;
          case 38: includes(i,0,m('='+Math.round(400*a*(100+5*n)/100))); break;
          case 39: includes(i,0,m('='+n*a)); includes(i,1,m('='+100*b)); break;
          case 40: includes(i,0,m('='+8*(20+n)*a)); includes(i,1,'='+2*(20+n)*a+'$'); break;
        }
      } else {
        switch(i) {
          case 27: includes(i,0,m('x='+a)); includes(i,1,m('x='+a+'\\pm\\sqrt{'+(a*a+1)+'}')); break;
          case 28: includes(i,0,eq('='+(a+8)+term(4*a-2,'i'),true)); includes(i,1,eq('='+frac(a-1,2)+'+'+frac(a+1,2)+'i',true)); break;
          case 29: includes(i,0,'闊 = '+a+' cm，長 = '+(a+3)+' cm'); break;
          case 30: includes(i,0,m('k='+(2*(a+2)-1))); includes(i,0,m('k=-'+(2*(a+2)+1))); break;
          case 31: includes(i,0,m('\\alpha+\\beta='+(a+b))); includes(i,0,m('\\alpha\\beta='+(a*b))); break;
          case 32: includes(i,0,eq('k='+a,true)); includes(i,1,eq('='+(a+1+2*a),true)); break;
          case 33: includes(i,1,m('y')+' 的最大值 = '+b*b); break;
          case 34: includes(i,0,'餘式 = '+(a+1)); break;
          case 35: includes(i,0,m('a='+a)); includes(i,0,m('b='+(5-a))); break;
          case 36: includes(i,1,m('x='+(n+1))); break;
          case 37: includes(i,0,'H.C.F. '+m('=x+'+a)); break;
          case 38: includes(i,0,eq('=\\frac{x+'+a+'}{x+'+(a+1)+'}',true)); break;
          case 39: includes(i,1,eq(a+'x-y+'+(a+2)+'=0',true)); break;
          case 40: includes(i,1,eq(a+'x+y-'+(2*a-1)+'=0',true)); break;
        }
      }
    }
  }
  function fingerprint(data, settings) {
    var serialized=JSON.stringify([data,settings.year,settings.className,settings.date || '',settings.schoolName || '']);
    var hash=2166136261;
    for (var i=0;i<serialized.length;i+=1) hash=Math.imul(hash ^ serialized.charCodeAt(i),16777619);
    return ('00000000'+(hash>>>0).toString(16)).slice(-8);
  }
  // Six base-32 characters encode a 30-bit deterministic worksheet seed.
  var alphabet='23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  function codeFor(n) {
    var code='';
    for (var i=0;i<6;i+=1) { code=alphabet[n & 31]+code; n=n>>>5; }
    return code;
  }
  function seedFor(code) {
    if (!/^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{6}$/.test(String(code))) throw Error('Invalid worksheet code');
    return String(code).split('').reduce(function(n,c){return n*32+alphabet.indexOf(c);},0);
  }
  function randomCode() {
    var n;
    if (typeof crypto!=='undefined' && crypto.getRandomValues) {
      var bytes=new Uint32Array(1); crypto.getRandomValues(bytes); n=bytes[0] & 0x3fffffff;
    } else n=Math.floor(Math.random()*0x40000000);
    return codeFor(n);
  }
  var orders={
    s1:{basic:[1,2,4,8,0,5,6,7,3,9,10,12,13,14,15,11,16,19,17,18,21,20,22,23,24,25],
      worked:[1,2,3,4,5,6,0,7,8,9,11,10,12,13]},
    s4:{basic:[0,2,3,1,4,7,12,13,5,6,9,10,11,21,22,24,25,14,15,8,23,20,18,19,16,17],
      worked:[1,0,2,6,3,4,5,9,10,11,12,7,8,13]}
  };
  function revised(data, grade, formal) {
    data=JSON.parse(JSON.stringify(data));
    if (grade==='s1' && formal) {
      data.basic[0][4]=['判斷（圈出答案）：81 是 9 的倍數。','正確','正確 ／ 錯誤'];
      data.basic[0][5]=['某日早上氣溫為 −3°C，晚上下降了 5°C。晚上的氣溫是多少？','−8°C'];
    }
    var all=data.basic[0].concat(data.basic[1]), order=orders[grade];
    all=order.basic.map(function(i){return all[i];});
    var split=14;
    data.basic=[all.slice(0,split),all.slice(split)];
    data.worked=order.worked.map(function(i){return data.worked[i];});
    delete data.title;
    return data;
  }
  function moduleFor(source, grade, formalSource) {
    var formalData=revised(formalSource,grade,true);
    // Page breaks are presentation only; preserve the existing formal content code.
    var codeData=JSON.parse(JSON.stringify(formalData));
    if (grade==='s4') {
      var basic=codeData.basic[0].concat(codeData.basic[1]);
      codeData.basic=[basic.slice(0,12),basic.slice(12)];
    }
    var formalCode=codeFor(parseInt(fingerprint(codeData,{}),16) & 0x3fffffff);
    function raw(code, series) {
      if (series==='formal') {
        if (code!==formalCode) throw Error('Invalid formal worksheet code');
        return {source:JSON.parse(JSON.stringify(formalData)),version:formalCode,variationTypes:[]};
      }
      var seed=seedFor(code), cycle=1+seed%1010;
      var data=JSON.parse(JSON.stringify(source)), types=[], row=[];
      for (var i=0;i<40;i+=1) {
        var n=2+candidateStart(grade,seed,i);
        row.push(n);
      }
      data.basic=data.basic.map(function(page,pi){return page.map(function(_,j){
        var i=pi*12+j, n=row[i];
        types.push({question:i+1,type:grade==='s1' && [4,8,12].indexOf(i)>=0 ?
          (cycle%2?'false-or-reversed':'true-or-forward'):'numeric'});
        return grade==='s1'?basicS1(i,n,cycle):basicS4(i,n,cycle);
      });});
      data.worked=data.worked.map(function(original,i){
        var result=grade==='s1'?s1Worked(i,row[i+26]):s4Worked(i,row[i+26]);
        result[2].forEach(function(p,j){p[3]=original[2][j][3];});
        types.push({question:i+27,type:grade==='s1' && i===8 ?
          (row[i+26]%2?'estimate-sufficient':'estimate-insufficient'):'numeric'});
        return result;
      });
      // Verification uses the numeric cycle used by the original question functions.
      return {source:data,version:'V'+cycle,questionParameters:row,variationTypes:types};
    }
    function checked(code,series) {
      if (code===formalCode) series='formal';
      var result=raw(code,series);
      if (series!=='formal') {
        verifyParameters(grade,result.questionParameters);
        verifyRendered(grade,result);
      }
      var layout=series==='formal' ? result.source : revised(result.source,grade,false);
      if (layout.basic[0].length!==14 || layout.basic[1].length!==12 || layout.worked.length!==14)
        throw Error('Invalid worksheet page structure');
      return result;
    }
    function generate(code,series) {
      if (code===formalCode) series='formal';
      var result=checked(code,series);
      if (series!=='formal') result.source=revised(result.source,grade,false);
      var order=orders[grade], variation={};
      result.variationTypes.forEach(function(entry){variation[entry.question]=entry.type;});
      var remapped={};
      order.basic.concat(order.worked.map(function(i){return i+26;})).forEach(function(old,i){
        if (variation[old+1]) remapped['q'+(i+1)]=variation[old+1];
      });
      result.version=code;
      result.params={variationTypes:remapped};
      var d=result.source;
      result.worksheetData={id:grade+'-xmas-2026',academicYear:'2026-2027',
        gradeLabel:grade==='s1'?'中一':'中四',title:'聖誕假期功課',scope:d.scope,qrText:d.qrText,
        qrImage:'./assets/qr-'+grade+'-xmas-2026.png',basicPages:d.basic,worked:d.worked,
        pageStarts:d.pageStarts,answerScale:d.answerScale};
      return result;
    }
    function verify(code,series) { checked(code,series); return {valid:true}; }
    return {generate:generate,verify:verify,source:source,formalCode:formalCode};
  }
  return {create:create,check:check,moduleFor:moduleFor,fingerprint:fingerprint,randomCode:randomCode,seedFor:seedFor,codeFor:codeFor,orders:orders};
});
