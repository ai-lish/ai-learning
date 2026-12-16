(function (root, factory) {
  var renderer = factory();
  if (typeof module === 'object' && module.exports) module.exports = renderer;
  else root.HolidayWorksheetRenderer = renderer;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function filename(date, className, answers, today, version, series) {
    var stamp = /^\d{4}-\d{2}-\d{2}$/.test(date || '') ? date : today;
    return String(stamp).replace(/-/g, '') + '_' + className + '_聖誕假期功課' + (series === 'formal' ? '_' + version : '_練習' + version) + (answers ? '_答案' : '');
  }

  function pageStarts(data) {
    var firstWorked = 1 + data.basicPages.reduce(function (sum, page) { return sum + page.length; }, 0);
    return [1, 1 + data.basicPages[0].length].concat(data.pageStarts.map(function (index) { return firstWorked + index; }));
  }

  function answerParts(item) {
    var match=/^\$([a-z])=([^$]+)\$(?: 或 \$\1=([^$]+)\$)?$/.exec(item[1]);
    if (match) return {prefix:'$'+match[1]+'=$ ', values:match[3] ? [match[2],match[3]] : [match[2]], math:true};
    var requested=/求 \$([a-z])\$/.exec(item[0]);
    if (requested && /^-?\d+(?:\.\d+)?$/.test(item[1])) return {prefix:'$'+requested[1]+'=$ ',values:[item[1]],math:true};
    return null;
  }
  // Split the first equality inside TeX without changing the mathematical expression.
  function splitEquality(text) {
    var match=/^([^$]*?)\$([^$=]*)=([^$]*)\$(.*)$/.exec(String(text));
    if (!match) return null;
    return [match[1]+(match[2]?'$'+match[2]+'$':''),'$='+match[3]+'$'+match[4]];
  }
  function rebuildLine(meta, seriesLabel) {
    return '重建：' + meta.assessmentId + ' · ' + seriesLabel + ' · ' + meta.version + ' · 指紋 ' + meta.version;
  }
  function render(data, settings, answers, appendMathText) {
    function el(tag, cls, text) {
      var node = document.createElement(tag);
      if (cls) node.className = cls;
      if (text != null) node.textContent = text;
      return node;
    }
    function rich(tag, cls, text) {
      var node = el(tag, cls);
      appendMathText(node, text || '');
      return node;
    }
    function page() {
      var node = el('section', 'print-page worksheet-page ' + (answers ? 'answer-page' : 'exam-page'));
      var seriesLabel = settings.series === 'formal' ? '正式' : '練習';
      node.appendChild(el('header', 'worksheet-heading',
        (settings.schoolName || '') + '　' + settings.year + ' ' + data.gradeLabel + '數學　' + data.title + ('（' + (settings.series === 'formal' ? '正式版　指紋 ' : '練習　指紋 ') + settings.version + '）') + (answers ? '　答案' : '')));
      if (answers && pages.length === 0 && settings.rebuildMetadata) {
        var meta = settings.rebuildMetadata;
        node.appendChild(el('small', 'paper-rebuild-metadata', rebuildLine(meta, seriesLabel)));
      }
      return node;
    }
    var pages = [];
    data.basicPages.forEach(function (items, index) {
      var p = page();
      if (index === 0) {
        p.appendChild(el('div', 'worksheet-front',
          '姓名：______________　　班別：' + settings.className + '（　　）　　學號：'));
        var boxes = el('span', 'worksheet-number-boxes');
        boxes.appendChild(el('i')); boxes.appendChild(el('i'));
        p.lastChild.appendChild(boxes);
        p.appendChild(el('div', 'worksheet-scope', '呈交日期：' + (settings.date || '______________') + '　　' + data.scope));
        p.appendChild(el('h2', 'worksheet-section', '甲部　基礎題（毋須列式，把答案寫在橫線上）'));
      }
      var table = el('table', 'worksheet-basic');
      var body = el('tbody');
      items.forEach(function (item, i) {
        var row = el('tr');
        row.appendChild(el('td', 'worksheet-num', String((index ? data.basicPages[0].length + 1 : 1) + i) + '.'));
        row.appendChild(rich('td', 'worksheet-basic-question', item[0]));
        var cell=el('td','worksheet-basic-answer');
        var parts=answerParts(item);
        if (parts) {
          cell.classList.add('worksheet-basic-answer--prefilled');
          var roots=el('div','worksheet-prefill'+(parts.values.length>1?' worksheet-prefill--two':''));
          parts.values.forEach(function(value,i) {
            if (i) roots.appendChild(el('span','worksheet-root-separator','或'));
            var root=el('span','worksheet-prefill-root');
            appendMathText(root,parts.prefix);
            if (answers) {
              var val=el('span','worksheet-red'); appendMathText(val,'$'+value+'$'); root.appendChild(val);
            }
            roots.appendChild(root);
          });
          cell.appendChild(roots);
        } else {
          if (answers) cell.classList.add('worksheet-red');
          var content=answers?item[1]:(item[2]||'');
          if (!answers && /_{2,}/.test(content)) {
            var pieces=content.split(/_{2,}/);
            pieces.forEach(function(piece,i) {
              if (i) cell.appendChild(el('span','worksheet-symbol-gap'));
              appendMathText(cell,piece);
            });
          } else appendMathText(cell,content);
        }
        row.appendChild(cell);
        body.appendChild(row);
      });
      table.appendChild(body);
      p.appendChild(table);
      if (index === 1) {
        var qr = el('aside', 'worksheet-qr');
        qr.appendChild(el('span', '', data.qrText));
        var img = el('img', 'worksheet-qr-image');
        img.src = data.qrImage;
        img.alt = '網上延伸練習 QR code';
        qr.appendChild(img);
        p.appendChild(qr);
      }
      pages.push(p);
    });
    var starts = data.pageStarts.concat([data.worked.length]);
    for (var pageIndex = 0; pageIndex < starts.length - 1; pageIndex += 1) {
      var p = page();
      if (pageIndex === 0) p.appendChild(el('h2', 'worksheet-section', '乙部　須列出算式'));
      data.worked.slice(starts[pageIndex], starts[pageIndex + 1]).forEach(function (question, offset) {
        var group = el('div', 'worksheet-question');
        var line = el('div', 'worksheet-question-head');
        line.appendChild(el('b', '', String(data.basicPages[0].length + data.basicPages[1].length + 1 + starts[pageIndex] + offset) + '.'));
        line.appendChild(rich('div', '', question[0]));
        group.appendChild(line);
        if (question[1]) group.appendChild(rich('div', 'worksheet-display', '$' + question[1] + '$'));
        var height = 0;
        var work = el('div', 'worksheet-work' + (answers ? ' worksheet-red' : ''));
        question[2].forEach(function (part) {
          height += part[3];
          if (part[1]) {
            var sub = el('div', 'worksheet-sub');
            sub.appendChild(el('span', '', part[0] || ''));
            sub.appendChild(rich('div', '', part[1]));
            group.appendChild(sub);
          }
          if (answers) part[2].forEach(function (lineText, lineIndex) {
            var answerLine = el('div', 'worksheet-answer-line');
            var split=splitEquality(lineText);
            if (split) {
              var label=el('span','worksheet-eq-label',part[0] && lineIndex===0 ? part[0] : '');
              answerLine.appendChild(label);
              var lhs=rich('span','worksheet-eq-left',split[0]);
              answerLine.appendChild(lhs);
              answerLine.appendChild(rich('span','worksheet-eq-right',split[1]));
              answerLine.classList.add('worksheet-equation');
            } else {
              appendMathText(answerLine,lineText);
              if (part[0] && lineIndex===0) answerLine.prepend(document.createTextNode(part[0]+'　'));
            }
            work.appendChild(answerLine);
          });
        });
        work.style.minHeight = (height / 567 * data.answerScale) + 'cm';
        group.appendChild(work);
        p.appendChild(group);
      });
      pages.push(p);
    }
    pages.forEach(function (p, i) { p.appendChild(el('footer', 'worksheet-footer', String(i + 1))); });
    return pages;
  }

  // Fit writing areas after MathJax has measured the actual lines.
  function fitPages(root) {
    Array.prototype.forEach.call(root.querySelectorAll('.worksheet-page'),function(page){
      var footer=page.querySelector('.worksheet-footer');
      var works=Array.prototype.slice.call(page.querySelectorAll('.worksheet-work'));
      if (!footer || !works.length) return;
      var original=works.map(function(work){return parseFloat(work.style.minHeight)||0;});
      function scale(n) { works.forEach(function(work,i){work.style.minHeight=(original[i]*n)+'cm';}); }
      function fits() {
        var questions=page.querySelectorAll('.worksheet-question');
        return questions[questions.length-1].getBoundingClientRect().bottom <= footer.getBoundingClientRect().top-6;
      }
      if (fits()) return;
      scale(0);
      if (!fits() && page.classList.contains('answer-page')) page.classList.add('worksheet-answer-compact');
      if (!fits()) return;
      var low=0, high=1;
      for(var i=0;i<12;i+=1) {
        var mid=(low+high)/2; scale(mid);
        if(fits()) low=mid; else high=mid;
      }
      scale(low);
    });
  }
  return { filename: filename, pageStarts: pageStarts, render: render, answerParts:answerParts, splitEquality:splitEquality, rebuildLine:rebuildLine, fitPages:fitPages };
});
