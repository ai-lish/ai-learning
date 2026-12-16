(function (root, factory) {
  var renderer = factory();
  if (typeof module === 'object' && module.exports) module.exports = renderer;
  else root.HolidayWorksheetRenderer = renderer;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function filename(date, className, answers, today, version, series) {
    var stamp = /^\d{4}-\d{2}-\d{2}$/.test(date || '') ? date : today;
    return String(stamp).replace(/-/g, '') + '_' + className + '_聖誕假期功課' + (series === 'formal' ? '' : '_練習' + (version || 'V1')) + (answers ? '_答案' : '');
  }

  function pageStarts(data) {
    var firstWorked = 1 + data.basicPages.reduce(function (sum, page) { return sum + page.length; }, 0);
    return [1, 1 + data.basicPages[0].length].concat(data.pageStarts.map(function (index) { return firstWorked + index; }));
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
        '神召會康樂中學　' + settings.year + ' ' + data.gradeLabel + '數學　' + data.title + (settings.version ? '（' + settings.version + '）' : '') + (answers ? '　答案　' + seriesLabel + settings.version : '')));
      if (answers && pages.length === 0 && settings.rebuildMetadata) {
        var meta = settings.rebuildMetadata;
        node.appendChild(el('small', 'paper-rebuild-metadata',
          '重建：' + meta.assessmentId + ' · ' + seriesLabel + ' · ' + meta.version + ' · 指紋 ' + meta.fingerprint));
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
        row.appendChild(rich('td', 'worksheet-basic-answer' + (answers ? ' worksheet-red' : ''),
          answers ? item[1] : (item[2] || '')));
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
            var answerLine = rich('div', 'worksheet-answer-line', lineText);
            if (part[0] && lineIndex === 0) answerLine.prepend(document.createTextNode(part[0] + '　'));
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

  return { filename: filename, pageStarts: pageStarts, render: render };
});
