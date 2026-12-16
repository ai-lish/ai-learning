(function (root, factory) {
  'use strict';
  var api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.RetestWordExport = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  'use strict';

  var WORD_NS = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
  var MATH_NS = 'http://schemas.openxmlformats.org/officeDocument/2006/math';
  var crcTable = null;

  function fail(message) { throw new Error('Word export: ' + message); }
  function escapeXml(value) {
    return String(value == null ? '' : value).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
  }
  function decodeXml(value) {
    return String(value || '').replace(/&#x([0-9a-f]+);/gi, function (_, code) {
      return String.fromCodePoint(parseInt(code, 16));
    }).replace(/&#([0-9]+);/g, function (_, code) {
      return String.fromCodePoint(parseInt(code, 10));
    }).replace(/&nbsp;/g, '\u00a0').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
  }
  function textRun(text) { return { type: 'text', text: String(text == null ? '' : text) }; }
  function mathRun(latex) { return { type: 'math', latex: String(latex || '') }; }
  function appendText(runs, text) {
    if (!text) return;
    var last = runs[runs.length - 1];
    if (last && last.type === 'text' && !last.red) last.text += text;
    else runs.push(textRun(text));
  }
  function inlineRunsFromText(value) {
    var text = String(value == null ? '' : value), output = [], cursor = 0;
    var expression = /\$([^$]+)\$/g, match;
    while ((match = expression.exec(text))) {
      appendText(output, text.slice(cursor, match.index));
      output.push(mathRun(match[1]));
      cursor = expression.lastIndex;
    }
    appendText(output, text.slice(cursor));
    return output;
  }

  function mathMlToOmml(xml, converter) {
    var convert = converter || (root && root.RetestMathMLToOMML && root.RetestMathMLToOMML.mml2omml);
    if (typeof convert !== 'function') fail('The bundled MathML-to-OMML converter is unavailable.');
    var result = convert(String(xml || ''));
    if (!result || !/<m:oMath\b/.test(result)) fail('MathML could not be converted to native Office Math.');
    // The bundled converter can emit literal comparison signs inside m:t.
    // Escape text nodes so that the DOCX document remains well formed.
    return String(result).replace(/<m:t\b([^>]*)>([\s\S]*?)<\/m:t>/g, function (_, attributes, value) {
      return '<m:t' + attributes + '>' + value.replace(/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);)/gi, '&amp;')
        .replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</m:t>';
    });
  }

  function domInlineRuns(element) {
    var output = [];
    function walk(node, red) {
      if (node.nodeType === 3) {
        if (red) { var run=textRun(node.nodeValue); run.red=true; output.push(run); }
        else appendText(output, node.nodeValue);
        return;
      }
      if (node.nodeType !== 1) return;
      if (node.classList.contains('worksheet-symbol-gap')) {
        appendText(output, '\u00a0\u00a0\u00a0');
        return;
      }
      if (node.classList.contains('worksheet-root-separator')) {
        output.push({type:'tab'}); appendText(output, '或'); output.push({type:'tab'});
        return;
      }
      red = red || (node.classList && node.classList.contains('worksheet-red'));
      if (node.classList && node.classList.contains('math-inline')) {
        var latex = node.getAttribute('data-latex');
        if (latex == null) fail('A rendered formula is missing its source TeX.');
        var math=mathRun(latex); if (red) math.red=true; output.push(math);
        return;
      }
      if (node.tagName === 'SVG' || node.tagName === 'MJX-CONTAINER' || node.classList.contains('exam-mc-bubble')) return;
      Array.prototype.forEach.call(node.childNodes, function(child){walk(child,red);});
    }
    walk(element,false);
    return output;
  }
  function paragraph(runs, style, align, extra) {
    return { type: 'paragraph', runs: runs || [], style: style || 'Normal', align: align || 'left', extra: extra || {} };
  }
  function spaceBlock(heightCm, ruled) {
    return { type: 'space', heightCm: Math.max(0, Number(heightCm) || 0), ruled: !!ruled };
  }
  function cmToTwips(cm) { return Math.round(Number(cm) * 1440 / 2.54); }
  function collectElement(element, output, context) {
    if (element.nodeType !== 1) return;
    var classes = element.classList;
    if (classes.contains('worksheet-qr')) {
      var qrText = element.querySelector('span');
      if (qrText) output.push(paragraph(domInlineRuns(qrText), 'Small'));
      output.push({ type: 'image', index: context.imageCount++ });
      return;
    }
    if (classes.contains('worksheet-question')) {
      var head = element.querySelector(':scope > .worksheet-question-head');
      if (head) output.push(paragraph(domInlineRuns(head), 'Question'));
      var display = element.querySelector(':scope > .worksheet-display');
      if (display) output.push(paragraph(domInlineRuns(display), 'Question', 'center'));
      Array.prototype.forEach.call(element.querySelectorAll(':scope > .worksheet-sub'), function (sub) {
        output.push(paragraph(domInlineRuns(sub), 'Question'));
      });
      var work = element.querySelector(':scope > .worksheet-work');
      if (work && context.kind === 'answers') {
        Array.prototype.forEach.call(work.children, function (line) {
          var left=line.querySelector('.worksheet-eq-left'), right=line.querySelector('.worksheet-eq-right');
          if (left && right) {
            var width=left.getBoundingClientRect().width / (parseFloat(root.getComputedStyle(root.document.documentElement).getPropertyValue('--preview-scale')) || 1);
            var label=line.querySelector('.worksheet-eq-label');
            var runs=label ? domInlineRuns(label) : [];
            runs=runs.concat([{type:'tab'}],domInlineRuns(left),[{type:'tab'}],domInlineRuns(right));
            output.push(paragraph(runs,'AnswerStep','left',{eqTab:Math.max(900,Math.round(width*15))}));
          } else output.push(paragraph(domInlineRuns(line), 'AnswerStep'));
        });
      } else if (work) {
        var cm = parseFloat(work.style.minHeight) || 0;
        if (cm > 0) output.push(spaceBlock(cm, false));
      }
      return;
    }
    if (classes.contains('worksheet-heading') || classes.contains('worksheet-section') ||
        classes.contains('worksheet-front') || classes.contains('worksheet-display') ||
        classes.contains('worksheet-footer')) {
      // Worksheet page numbers belong in the Word footer, outside the space for answers.
      if (classes.contains('worksheet-footer')) return;
      output.push(paragraph(domInlineRuns(element),
        classes.contains('worksheet-heading') ? 'Title' : classes.contains('worksheet-section') ? 'SectionHeading' : 'Small',
        classes.contains('worksheet-heading') || classes.contains('worksheet-footer') ? 'center' : 'left'));
      return;
    }
    if (classes.contains('exam-boundary-note--left') || classes.contains('exam-boundary-note--right')) return;
    if (element.tagName === 'SVG') return;
    if (classes.contains('math-inline')) {
      output.push(paragraph(domInlineRuns(element), 'Normal'));
      return;
    }
    if (element.tagName === 'TABLE') {
      var tableRows = [], rowHeightsCm = [], pairedCells = [];
      Array.prototype.forEach.call(element.querySelectorAll('tr'), function (row) {
        pairedCells.push(Array.prototype.map.call(row.children,function(cell) {
          return !!cell.querySelector('.worksheet-prefill--two');
        }));
        tableRows.push(Array.prototype.map.call(row.children, function (cell) {
          return domInlineRuns(cell);
        }));
        if (classes.contains('worksheet-basic')) {
          // Computed layout pixels are unaffected by the preview's zoom or transform.
          var pixels = parseFloat(root.getComputedStyle(row).height) || row.offsetHeight;
          rowHeightsCm.push(pixels * 2.54 / 96);
        }
      });
      var columnWeights = classes.contains('worksheet-basic') && element.rows.length ?
        Array.prototype.map.call(element.rows[0].cells, function (cell) { return cell.offsetWidth; }) : null;
      output.push({ type: 'table', rows: tableRows, rowHeightsCm: rowHeightsCm, columnWeights: columnWeights, pairedCells:pairedCells });
      return;
    }
    if (classes.contains('question-row')) {
      var questionRuns = [], number = element.querySelector(':scope > .question-number');
      var label = element.querySelector(':scope > .question-subquestion-label');
      var body = element.querySelector(':scope > .question-body');
      var marks = element.querySelector(':scope > .question-marks');
      if (number) questionRuns = questionRuns.concat(domInlineRuns(number));
      if (label && label.textContent.trim()) { appendText(questionRuns, '　'); questionRuns = questionRuns.concat(domInlineRuns(label)); }
      if (body) { appendText(questionRuns, '　'); questionRuns = questionRuns.concat(domInlineRuns(body)); }
      if (marks && marks.textContent.trim()) { appendText(questionRuns, '\t'); questionRuns = questionRuns.concat(domInlineRuns(marks)); }
      output.push(paragraph(questionRuns, 'Question', 'left', { rightTab: !!(marks && marks.textContent.trim()) }));
      return;
    }
    if (classes.contains('answer-step')) {
      var answerBody = element.querySelector(':scope > .answer-body');
      var answerMark = element.querySelector(':scope > .answer-mark');
      var left=answerBody && answerBody.querySelector('.answer-eq-left');
      var right=answerBody && answerBody.querySelector('.answer-eq-right');
      var answerRuns=left && right ? [{type:'tab'}].concat(domInlineRuns(left),[{type:'tab'}],domInlineRuns(right)) :
        (answerBody ? domInlineRuns(answerBody) : domInlineRuns(element));
      var eqTab=left ? Math.max(900,Math.round(left.getBoundingClientRect().width /
        (parseFloat(root.getComputedStyle(root.document.documentElement).getPropertyValue('--preview-scale')) || 1)*15)) : 0;
      if (answerMark && answerMark.textContent.trim() && !classes.contains('answer-step--check') && !classes.contains('answer-step--note')) {
        answerRuns.push({type:'tab'});
        answerRuns = answerRuns.concat(domInlineRuns(answerMark));
      }
      output.push(paragraph(answerRuns, 'AnswerStep', 'left', {
        eqTab:eqTab, rightTab: !!(answerMark && answerMark.textContent.trim())
      }));
      return;
    }
    if (classes.contains('choice-row')) {
      Array.prototype.forEach.call(element.querySelectorAll(':scope > .choice-option'), function (option) {
        var choiceLabel = option.querySelector(':scope > .choice-label');
        var choiceContent = option.querySelector(':scope > .choice-math');
        var runs = choiceLabel ? domInlineRuns(choiceLabel) : [];
        if (choiceLabel) appendText(runs, '　');
        runs = runs.concat(domInlineRuns(choiceContent || option));
        output.push(paragraph(runs, option.classList.contains('answer-on-paper-correct') ? 'AnswerStep' : 'Choice'));
      });
      var choiceAnswer = element.querySelector(':scope > .choice-answer');
      if (choiceAnswer && context.kind === 'answers') output.push(paragraph(domInlineRuns(choiceAnswer), 'Normal'));
      return;
    }
    if (classes.contains('function-graph-row')) {
      Array.prototype.forEach.call(element.querySelectorAll(':scope > .function-graph-option'), function (option) {
        output.push(paragraph(domInlineRuns(option), 'Choice'));
        if (option.querySelector('svg')) output.push({ type: 'image', index: context.imageCount++, graph: true });
      });
      return;
    }
    if (classes.contains('exam-writing-lines')) {
      var lineCount = element.querySelectorAll(':scope > .exam-writing-line').length;
      if (lineCount) output.push(spaceBlock(lineCount * 0.77, true));
      return;
    }
    if (classes.contains('exam-writing-space') || classes.contains('work-space')) {
      var heightCm = parseFloat(element.style.height) || 0;
      if (heightCm > 0) output.push(spaceBlock(heightCm, false));
      return;
    }
    if (classes.contains('exam-mc-answer-sheet')) {
      var sheetTitle = element.querySelector('h3');
      if (sheetTitle) output.push(paragraph(domInlineRuns(sheetTitle), 'SectionHeading'));
      Array.prototype.forEach.call(element.children, function (child) {
        if (child.tagName === 'DIV' && child.classList.contains('exam-mc-answer-row')) {
          output.push(paragraph(domInlineRuns(child), 'Choice'));
        } else if (child.tagName === 'P') output.push(paragraph(domInlineRuns(child), 'Small'));
      });
      return;
    }
    if (classes.contains('exam-boundary-note--bottom')) {
      output.push(paragraph(domInlineRuns(element), 'Small', 'center'));
      return;
    }
    if (classes.contains('paper-title--combined') || classes.contains('exam-paper-name')) {
      output.push(paragraph(domInlineRuns(element), 'Title', 'center'));
      return;
    }
    if (classes.contains('exam-paper-book-title')) {
      output.push(paragraph(domInlineRuns(element), 'SectionHeading', 'center'));
      return;
    }
    if (classes.contains('exam-paper-limits')) {
      output.push(paragraph(domInlineRuns(element), 'SmallBold', 'center'));
      return;
    }
    if (classes.contains('paper-school') || classes.contains('exam-paper-school')) {
      output.push(paragraph(domInlineRuns(element), 'Subtitle', 'center'));
      return;
    }
    if (classes.contains('paper-rebuild-metadata')) {
      output.push(paragraph(domInlineRuns(element), 'Small'));
      return;
    }
    if (classes.contains('answer-heading')) {
      output.push(paragraph(domInlineRuns(element), context.kind === 'paper' ? 'Small' : 'SectionHeading'));
      return;
    }
    if (classes.contains('exam-section-heading') || classes.contains('exam-question-continuation')) {
      output.push(paragraph(domInlineRuns(element), 'SectionHeading'));
      return;
    }
    if (classes.contains('exam-page-footer')) {
      output.push(paragraph(domInlineRuns(element), 'Small', 'center'));
      return;
    }
    if (classes.contains('exam-end-mark')) {
      output.push(paragraph(domInlineRuns(element), 'SectionHeading', 'center'));
      return;
    }
    if (classes.contains('exam-candidate-notice')) {
      if (classes.contains('exam-candidate-notice--compact')) {
        output.push(paragraph(domInlineRuns(element), 'Small', 'center'));
        return;
      }
      var noticeHeading = element.querySelector(':scope > h2');
      if (noticeHeading) output.push(paragraph(domInlineRuns(noticeHeading), 'NoticeHeading', 'center'));
      Array.prototype.forEach.call(element.querySelectorAll(':scope > ol > li'), function (item) {
        output.push(paragraph(domInlineRuns(item), 'Small'));
      });
      return;
    }
    if (classes.contains('exam-student-grid')) {
      var studentRuns = [];
      Array.prototype.forEach.call(element.children, function (cell, index) {
        if (index) appendText(studentRuns, '　　');
        studentRuns = studentRuns.concat(domInlineRuns(cell));
      });
      output.push(paragraph(studentRuns, 'Small'));
      return;
    }
    if (classes.contains('exam-student-cell')) {
      output.push(paragraph(domInlineRuns(element), 'Small'));
      return;
    }
    var directElements = Array.prototype.filter.call(element.children || [], function (child) {
      return child.tagName !== 'MJX-CONTAINER';
    });
    if (!directElements.length) {
      var leafRuns = domInlineRuns(element);
      if (leafRuns.some(function (run) { return run.type === 'math' || run.text.trim(); })) {
        var style = classes.contains('exam-paper-course') || classes.contains('exam-paper-limits') ||
          classes.contains('paper-info') || classes.contains('exam-candidate-notice--compact') ? 'Small' : 'Normal';
        output.push(paragraph(leafRuns, style, classes.contains('exam-paper-course') || classes.contains('exam-paper-limits') ? 'center' : 'left'));
      }
      return;
    }
    directElements.forEach(function (child) { collectElement(child, output, context); });
  }
  function modelFromDomPages(pageElements, kind, metadata) {
    var context = { kind: kind, imageCount: 0 };
    var pages = Array.prototype.map.call(pageElements || [], function (page) {
      var blocks = [];
      Array.prototype.forEach.call(page.children, function (child) { collectElement(child, blocks, context); });
      return { blocks: blocks };
    });
    return { kind: kind, pages: pages, metadata: metadata || {} };
  }

  function tableFromBlock(block) {
    var rows = (block.rows || []).map(function (row) {
      return row.map(function (cell) {
        if (cell && Array.isArray(cell.parts)) return cell.parts.reduce(function (all, part) {
          return all.concat(part.math != null ? [mathRun(part.math)] : inlineRunsFromText(part.text || ''));
        }, []);
        if (cell && cell.math != null) return [mathRun(cell.math)];
        return inlineRunsFromText(cell && cell.text != null ? cell.text : cell);
      });
    });
    return { type: 'table', rows: rows };
  }
  function modelFromBlocks(pages, kind, metadata) {
    var outputPages = (pages || []).map(function (page) {
      var blocks = [];
      (page.blocks || []).forEach(function (block) {
        if (block.kind === 'question') {
          var questionRuns = [];
          if (block.number != null && block.displayNumber !== false) appendText(questionRuns, String(block.number) + '.　');
          questionRuns = questionRuns.concat(inlineRunsFromText(block.text || ''));
          if (block.followupMath) questionRuns = questionRuns.concat([textRun(' '), mathRun(block.followupMath)]);
          var marks = block.displayMarks != null ? block.displayMarks : block.marks;
          if (marks) appendText(questionRuns, '　(' + marks + ' 分)');
          blocks.push(paragraph(questionRuns, 'Question'));
        } else if (block.kind === 'subquestion') {
          var subRuns = [];
          if (block.label) appendText(subRuns, '(' + block.label + ')　');
          subRuns = subRuns.concat(block.math != null ? [mathRun(block.math)] : inlineRunsFromText(block.text || ''));
          if (block.followupMath) subRuns = subRuns.concat([textRun(' '), mathRun(block.followupMath)]);
          if (block.marks) appendText(subRuns, '　(' + block.marks + ' 分)');
          blocks.push(paragraph(subRuns, 'Question'));
        } else if (block.kind === 'choices') {
          (block.options || []).forEach(function (option, index) {
            appendText(blocks, '');
            blocks.push(paragraph([textRun(['A.', 'B.', 'C.', 'D.'][index] + '　')].concat(
              block.optionDisplayMode === 'plain-or-math' ? inlineRunsFromText(option) : [mathRun(option)]), 'Choice'));
          });
        } else if (block.kind === 'table') blocks.push(tableFromBlock(block));
        else if (block.kind === 'answerHeading') blocks.push(paragraph(inlineRunsFromText(block.text || ''), 'SectionHeading'));
        else if (block.kind === 'answerStep') {
          var answerRuns = inlineRunsFromText(block.text || '');
          var mark = block.markLabel || block.mark || '';
          if (mark) { appendText(answerRuns, '\t'); appendText(answerRuns, mark); }
          blocks.push(paragraph(answerRuns, 'AnswerStep', 'left', { rightTab: !!mark }));
        } else if (block.kind === 'formulaBox') {
          blocks.push(paragraph(inlineRunsFromText(block.title || ''), 'SectionHeading', 'center'));
          (block.leftFormulas || []).forEach(function (formula) { blocks.push(paragraph([mathRun(formula)], 'Normal')); });
          if (block.rightFormula) blocks.push(paragraph([mathRun(block.rightFormula)], 'Normal'));
        } else if (block.kind === 'spacer') {
          if (Number(block.cm) > 0) blocks.push(spaceBlock(block.cm, false));
        } else if (block.kind === 'functionGraphChoices') {
          (block.options || []).forEach(function (option, index) {
            blocks.push(paragraph([textRun(['A.', 'B.', 'C.', 'D.'][index] + ' ' + option)], 'Choice'));
          });
        }
      });
      return { blocks: blocks };
    });
    return { kind: kind, pages: outputPages, metadata: metadata || {} };
  }

  function runProperties(style, worksheet) {
    var color = style === 'AnswerStep' ? '<w:color w:val="C00000"/>' : '';
    var bold = style === 'Title' || style === 'Subtitle' || style === 'SectionHeading' ||
      style === 'NoticeHeading' || style === 'SmallBold' ? '<w:b/><w:bCs/>' : '';
    var size = style === 'Title' ? 30 : style === 'Subtitle' ? 28 : style === 'Small' ? 19 :
      style === 'NoticeHeading' || style === 'SmallBold' ? 18 :
      style === 'Choice' ? 21 : style === 'Question' || style === 'AnswerStep' ? 25 : 24;
    if (worksheet) size = style === 'Title' ? 20 : style === 'Small' ? 18 : 22;
    return '<w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="PMingLiU" w:cs="Times New Roman"/>' +
      '<w:lang w:val="en-US" w:eastAsia="zh-TW"/>' + bold + color + '<w:sz w:val="' + size + '"/><w:szCs w:val="' + size + '"/></w:rPr>';
  }
  function textRunXml(run, style, worksheet) {
    if (run.type === 'tab') return '<w:r>' + runProperties(style, worksheet) + '<w:tab/></w:r>';
    return '<w:r>' + runProperties(style, worksheet) + '<w:t xml:space="preserve">' + escapeXml(run.text) + '</w:t></w:r>';
  }
  function mathMlForTex(tex, convert) {
    if (typeof convert !== 'function') fail('MathJax TeX-to-MathML conversion is unavailable.');
    var result = convert('\\displaystyle ' + String(tex || ''));
    if (result && typeof result.then === 'function') fail('MathJax returned asynchronous MathML where synchronous conversion was expected.');
    return String(result || '');
  }
  function redMath(omml) {
    return omml.replace(/<m:r>(<m:rPr>[\s\S]*?<\/m:rPr>)?/g,
      '<m:r>$1<w:rPr><w:color w:val="C00000"/></w:rPr>');
  }
  function paragraphXml(block, texToMathMl, mathMlToOfficeMath, pageBreakBefore, worksheet) {
    var style = block.style || 'Normal', pPr = '<w:pStyle w:val="' + escapeXml(style) + '"/>';
    if (pageBreakBefore) pPr += '<w:pageBreakBefore/>';
    if (block.align === 'center') pPr += '<w:jc w:val="center"/>';
    if (block.align === 'right') pPr += '<w:jc w:val="right"/>';
    if (block.extra && (block.extra.eqTab || block.extra.rightTab)) {
      pPr += '<w:tabs>' + (block.extra.eqTab ? '<w:tab w:val="right" w:pos="' + block.extra.eqTab +
        '"/><w:tab w:val="left" w:pos="' + (block.extra.eqTab+30) + '"/>' : '') +
        (block.extra.rightTab ? '<w:tab w:val="right" w:pos="9700"/>' : '') + '</w:tabs>';
    }
    if (style === 'Title') pPr += '<w:spacing w:before="80" w:after="60"/>';
    else if (style === 'Question') pPr += '<w:spacing w:before="80" w:after="60" w:line="300" w:lineRule="auto"/><w:keepLines/>';
    else if (style === 'AnswerStep') pPr += '<w:spacing w:before="0" w:after="20" w:line="280" w:lineRule="auto"/><w:keepLines/>';
    else if (style === 'Choice') pPr += '<w:spacing w:before="0" w:after="0" w:line="280" w:lineRule="auto"/><w:keepLines/>';
    else if (style === 'Small' || style === 'SmallBold' || style === 'NoticeHeading') pPr += '<w:spacing w:before="0" w:after="30" w:line="240" w:lineRule="auto"/>';
    else pPr += '<w:spacing w:before="0" w:after="80" w:line="300" w:lineRule="auto"/>';
    if (worksheet) {
      // Match the worksheet's 11pt body and 10pt heading; keep formula lines expandable.
      pPr = '<w:pStyle w:val="' + escapeXml(style) + '"/>' + (pageBreakBefore ? '<w:pageBreakBefore/>' : '');
      if (block.align === 'center') pPr += '<w:jc w:val="center"/>';
      if (block.align === 'right') pPr += '<w:jc w:val="right"/>';
      if (block.extra && (block.extra.eqTab || block.extra.rightTab)) {
        pPr += '<w:tabs>' + (block.extra.eqTab ? '<w:tab w:val="right" w:pos="' + block.extra.eqTab +
          '"/><w:tab w:val="left" w:pos="' + (block.extra.eqTab+30) + '"/>' : '') +
          (block.extra.rightTab ? '<w:tab w:val="right" w:pos="9700"/>' : '') + '</w:tabs>';
      }
      pPr += '<w:spacing w:before="' + (style === 'Question' ? '120' : '0') + '" w:after="' +
        (style === 'Title' ? '100' : style === 'SectionHeading' ? '60' : '0') +
        '" w:line="308" w:lineRule="atLeast"/><w:keepLines/>';
    }
    var content = (block.runs || []).map(function (run) {
      if (run.type === 'math') {
        var omml=mathMlToOmml(mathMlForTex(run.latex, texToMathMl), mathMlToOfficeMath);
        return run.red || style === 'AnswerStep' ? redMath(omml) : omml;

      }
      if (run.type === 'tab') return '<w:r>' + runProperties(style, worksheet) + '<w:tab/></w:r>';
      return textRunXml(run, run.red ? 'AnswerStep' : style, worksheet);
    }).join('');
    return '<w:p><w:pPr>' + pPr + '</w:pPr>' + content + '</w:p>';
  }
  function tableXml(block, texToMathMl, mathMlToOfficeMath) {
    var borders = '<w:tblBorders><w:top w:val="single" w:sz="4" w:space="0" w:color="777777"/><w:left w:val="single" w:sz="4" w:space="0" w:color="777777"/><w:bottom w:val="single" w:sz="4" w:space="0" w:color="777777"/><w:right w:val="single" w:sz="4" w:space="0" w:color="777777"/><w:insideH w:val="single" w:sz="4" w:space="0" w:color="AAAAAA"/><w:insideV w:val="single" w:sz="4" w:space="0" w:color="AAAAAA"/></w:tblBorders>';
    var columnCount = Math.max(1, (block.rows || []).reduce(function (maximum, row) {
      return Math.max(maximum, row.length);
    }, 0));
    var tableWidth = 10080;
    var baseColumnWidth = Math.floor(tableWidth / columnCount);
    var columnWidths = Array.from({ length: columnCount }, function (_, index) {
      return index === columnCount - 1 ? tableWidth - baseColumnWidth * (columnCount - 1) : baseColumnWidth;
    });
    if (block.columnWeights && block.columnWeights.length === columnCount) {
      var weightTotal = block.columnWeights.reduce(function (sum, width) { return sum + width; }, 0);
      if (weightTotal > 0) {
        columnWidths = block.columnWeights.map(function (width) { return Math.round(tableWidth * width / weightTotal); });
        columnWidths[columnCount - 1] += tableWidth - columnWidths.reduce(function (sum, width) { return sum + width; }, 0);
      }
    }
    var grid = '<w:tblGrid>' + columnWidths.map(function (width) {
      return '<w:gridCol w:w="' + width + '"/>';
    }).join('') + '</w:tblGrid>';
    var rows = (block.rows || []).map(function (row, rowIndex) {
      var cells = row.map(function (runs, index) {
        var width=columnWidths[index];
        var tabs=block.pairedCells && block.pairedCells[rowIndex] && block.pairedCells[rowIndex][index] ?
          '<w:tabs><w:tab w:val="center" w:pos="'+Math.round(width*.5)+'"/><w:tab w:val="left" w:pos="'+Math.round(width*.58)+'"/></w:tabs>' : '';
        var content = '<w:p><w:pPr>'+tabs+'<w:spacing w:after="40"/></w:pPr>' + (runs || []).map(function (run) {
          if (run.type==='tab') return '<w:r><w:tab/></w:r>';
          if (run.type === 'math') {
            var omml=mathMlToOmml(mathMlForTex(run.latex, texToMathMl), mathMlToOfficeMath);
            return run.red ? redMath(omml) : omml;
          }
          return textRunXml(run, run.red ? 'AnswerStep' : 'Normal', !!(block.rowHeightsCm || []).length);
        }).join('') + '</w:p>';
        return '<w:tc><w:tcPr><w:tcW w:w="' + columnWidths[index] + '" w:type="dxa"/></w:tcPr>' + content + '</w:tc>';
      }).join('');
      var height = (block.rowHeightsCm || [])[rowIndex];
      var rowProperties = height > 0 ? '<w:trPr><w:trHeight w:val="' + cmToTwips(height) + '" w:hRule="exact"/></w:trPr>' : '';
      return '<w:tr>' + rowProperties + cells + '</w:tr>';
    }).join('');
    return '<w:tbl><w:tblPr><w:tblW w:w="' + tableWidth + '" w:type="dxa"/><w:tblLayout w:type="fixed"/>' + borders + '</w:tblPr>' + grid + rows + '</w:tbl>';
  }
  function spaceXml(block) {
    var total = cmToTwips(block.heightCm);
    if (!(total > 0)) return '';
    var count = block.ruled ? Math.max(1, Math.round(block.heightCm / 0.77)) : 1;
    var output = '';
    var border = block.ruled ? '<w:pBdr><w:bottom w:val="single" w:sz="4" w:space="0" w:color="555555"/>' +
      '<w:between w:val="single" w:sz="4" w:space="0" w:color="555555"/></w:pBdr>' : '';
    for (var index = 0; index < count; index += 1) {
      var line = Math.floor(total * (index + 1) / count) - Math.floor(total * index / count);
      output += '<w:p><w:pPr>' + border + '<w:spacing w:before="0" w:after="0" w:line="' + line +
        '" w:lineRule="exact"/></w:pPr><w:r><w:rPr><w:sz w:val="2"/></w:rPr><w:t xml:space="preserve"> </w:t></w:r></w:p>';
    }
    return output;
  }
  function pageXml(page, texToMathMl, mathMlToOfficeMath, pageBreakBefore, worksheet) {
    var blocks = page.blocks || [];
    return blocks.map(function (block, index) {
      var breakBefore = pageBreakBefore && index === 0;
      if (block.type === 'paragraph') return paragraphXml(block, texToMathMl, mathMlToOfficeMath, breakBefore, worksheet);
      var output = '';
      if (breakBefore) output += '<w:p><w:pPr><w:pageBreakBefore/></w:pPr></w:p>';
      if (block.type === 'table') output += tableXml(block, texToMathMl, mathMlToOfficeMath);
      else if (block.type === 'image') output += imageXml(block.index, block.graph);
      else if (block.type === 'space') output += spaceXml(block);
      return output;
    }).join('');
  }
  function documentXml(model, texToMathMl, mathMlToOfficeMath) {
    var sideMargin = model.metadata && model.metadata.layout === 'exam' ? 510 : 907;
    var worksheet = !!(model.metadata && model.metadata.worksheet);
    var content = (model.pages || []).map(function (page, index) {
      return pageXml(page, texToMathMl, mathMlToOfficeMath, index > 0, worksheet);
    }).join('');
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
      '<w:document xmlns:w="' + WORD_NS + '" xmlns:m="' + MATH_NS + '" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:body>' + content +
      '<w:sectPr>' + (worksheet ? '<w:footerReference w:type="default" r:id="rIdFooter"/>' : '') + '<w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="794" w:right="' + sideMargin +
      '" w:bottom="794" w:left="' + sideMargin + '" w:header="425" w:footer="425" w:gutter="0"/></w:sectPr></w:body></w:document>';
  }
  function imageXml(index, graph) {
    var width = graph ? 1500000 : 720000, height = graph ? 1000000 : 720000;
    return '<w:p><w:r><w:drawing><wp:inline xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" distT="0" distB="0" distL="0" distR="0">' +
      '<wp:extent cx="' + width + '" cy="' + height + '"/><wp:docPr id="' + (index + 1) + '" name="Image"/>' +
      '<a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">' +
      '<pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="0" name="QR.png"/><pic:cNvPicPr/></pic:nvPicPr>' +
      '<pic:blipFill><a:blip xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" r:embed="rId' + (index + 2) + '"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill>' +
      '<pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="' + width + '" cy="' + height + '"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr>' +
      '</pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>';
  }
  function stylesXml() {
    var font = '<w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="PMingLiU" w:cs="Times New Roman"/><w:lang w:val="en-US" w:eastAsia="zh-TW"/><w:sz w:val="24"/></w:rPr>';
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles xmlns:w="' + WORD_NS + '">' +
      '<w:docDefaults><w:rPrDefault>' + font + '</w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="80" w:line="300" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>' +
      '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>' +
      ['Title', 'Subtitle', 'Small', 'SmallBold', 'NoticeHeading', 'Question', 'AnswerStep', 'Choice', 'SectionHeading'].map(function (id) {
        return '<w:style w:type="paragraph" w:styleId="' + id + '"><w:name w:val="' + id + '"/><w:basedOn w:val="Normal"/></w:style>';
      }).join('') + '</w:styles>';
  }
  function contentTypesXml(worksheet) {
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/>' +
      '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>' +
      '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>' +
      (worksheet ? '<Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>' : '') +
      '</Types>';
  }
  function rootRelsXml() {
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>' +
      '</Relationships>';
  }
  function documentRelsXml(imageCount, worksheet) {
    var images = '';
    for (var i = 0; i < imageCount; i += 1) {
      images += '<Relationship Id="rId' + (i + 2) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/image' + i + '.png"/>';
    }
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>' +
      images + (worksheet ? '<Relationship Id="rIdFooter" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/>' : '') + '</Relationships>';
  }
  function worksheetFooterXml() {
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:ftr xmlns:w="' + WORD_NS + '">' +
      '<w:p><w:pPr><w:jc w:val="center"/><w:spacing w:before="0" w:after="0"/></w:pPr>' +
      '<w:fldSimple w:instr="PAGE"><w:r><w:t>1</w:t></w:r></w:fldSimple></w:p></w:ftr>';
  }
  function utf8(text) {
    var value = String(text), bytes = [];
    for (var index = 0; index < value.length; index += 1) {
      var code = value.charCodeAt(index);
      if (code >= 0xd800 && code <= 0xdbff && index + 1 < value.length) {
        var low = value.charCodeAt(index + 1);
        if (low >= 0xdc00 && low <= 0xdfff) {
          code = ((code - 0xd800) << 10) + low - 0xdc00 + 0x10000;
          index += 1;
        }
      }
      if (code < 0x80) bytes.push(code);
      else if (code < 0x800) bytes.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f));
      else if (code < 0x10000) bytes.push(0xe0 | (code >> 12), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
      else bytes.push(0xf0 | (code >> 18), 0x80 | ((code >> 12) & 0x3f), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
    }
    return new Uint8Array(bytes);
  }
  function decodeUtf8(bytes) {
    var output = '', index = 0;
    while (index < bytes.length) {
      var first = bytes[index++], code;
      if (first < 0x80) code = first;
      else if ((first & 0xe0) === 0xc0) code = ((first & 0x1f) << 6) | (bytes[index++] & 0x3f);
      else if ((first & 0xf0) === 0xe0) code = ((first & 0x0f) << 12) | ((bytes[index++] & 0x3f) << 6) | (bytes[index++] & 0x3f);
      else code = ((first & 0x07) << 18) | ((bytes[index++] & 0x3f) << 12) | ((bytes[index++] & 0x3f) << 6) | (bytes[index++] & 0x3f);
      if (code <= 0xffff) output += String.fromCharCode(code);
      else {
        code -= 0x10000;
        output += String.fromCharCode(0xd800 + (code >> 10), 0xdc00 + (code & 0x3ff));
      }
    }
    return output;
  }
  function crc32(bytes) {
    if (!crcTable) {
      crcTable = [];
      for (var n = 0; n < 256; n += 1) {
        var c = n;
        for (var bit = 0; bit < 8; bit += 1) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
        crcTable[n] = c >>> 0;
      }
    }
    var crc = 0xffffffff;
    for (var index = 0; index < bytes.length; index += 1) crc = crcTable[(crc ^ bytes[index]) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
  }
  function zipStored(files) {
    var localParts = [], centralParts = [], localOffset = 0;
    function u16(value) { return [value & 0xff, (value >>> 8) & 0xff]; }
    function u32(value) { return [value & 0xff, (value >>> 8) & 0xff, (value >>> 16) & 0xff, (value >>> 24) & 0xff]; }
    files.forEach(function (file) {
      var name = utf8(file.name), data = file.content instanceof Uint8Array ? file.content : utf8(file.content), crc = crc32(data);
      var localHeader = new Uint8Array([].concat([0x50, 0x4b, 0x03, 0x04], u16(20), u16(0x0800), u16(0),
        u16(0), u16(0), u32(crc), u32(data.length), u32(data.length), u16(name.length), u16(0), Array.from(name), Array.from(data)));
      localParts.push(localHeader);
      var central = new Uint8Array([].concat([0x50, 0x4b, 0x01, 0x02], u16(20), u16(20), u16(0x0800), u16(0),
        u16(0), u16(0), u32(crc), u32(data.length), u32(data.length), u16(name.length), u16(0), u16(0), u16(0),
        u16(0), u32(0), u32(localOffset), Array.from(name)));
      centralParts.push(central);
      localOffset += localHeader.length;
    });
    var centralSize = centralParts.reduce(function (sum, part) { return sum + part.length; }, 0);
    var end = new Uint8Array([].concat([0x50, 0x4b, 0x05, 0x06], u16(0), u16(0), u16(files.length), u16(files.length),
      u32(centralSize), u32(localOffset), u16(0)));
    var totalLength = localOffset + centralSize + end.length, output = new Uint8Array(totalLength), offset = 0;
    localParts.concat(centralParts, [end]).forEach(function (part) { output.set(part, offset); offset += part.length; });
    return output;
  }
  function createDocx(model, mathMlFromTex, mathMlToOfficeMath) {
    if (!model || !Array.isArray(model.pages) || !model.pages.length) fail('No rendered pages to export.');
    var images = model.images || (model.png ? [model.png] : []);
    var worksheet = !!(model.metadata && model.metadata.worksheet);
    var files = [
      { name: '[Content_Types].xml', content: contentTypesXml(worksheet) },
      { name: '_rels/.rels', content: rootRelsXml() },
      { name: 'word/document.xml', content: documentXml(model, mathMlFromTex, mathMlToOfficeMath) },
      { name: 'word/styles.xml', content: stylesXml() },
      { name: 'word/_rels/document.xml.rels', content: documentRelsXml(images.length, worksheet) }
    ];
    if (worksheet) files.push({ name: 'word/footer1.xml', content: worksheetFooterXml() });
    images.forEach(function (bytes, index) { files.push({ name: 'word/media/image' + index + '.png', content: bytes }); });
    return zipStored(files);
  }
  async function loadImages(pages) {
    var nodes = [];
    Array.prototype.forEach.call(pages, function (page) {
      nodes = nodes.concat(Array.prototype.slice.call(page.querySelectorAll('.worksheet-qr-image, .function-graph-option svg')));
    });
    return Promise.all(nodes.map(async function (node) {
      if (node.tagName.toLowerCase() === 'img') {
        var response = await fetch(node.src);
        if (!response.ok) fail('Image could not be loaded.');
        return new Uint8Array(await response.arrayBuffer());
      }
      var svg = node.cloneNode(true);
      svg.setAttribute('width', '360'); svg.setAttribute('height', '240');
      var url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' }));
      try {
        var img = new Image();
        await new Promise(function (resolve, reject) { img.onload = resolve; img.onerror = reject; img.src = url; });
        var canvas = document.createElement('canvas'); canvas.width = 360; canvas.height = 240;
        canvas.getContext('2d').drawImage(img, 0, 0);
        var binary = atob(canvas.toDataURL('image/png').split(',')[1]);
        return Uint8Array.from(binary, function (c) { return c.charCodeAt(0); });
      } finally { URL.revokeObjectURL(url); }
    }));
  }
  function extractStoredEntry(bytes, entryName) {
    var data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes), view = new DataView(data.buffer, data.byteOffset, data.byteLength);
    var wanted = utf8(entryName), offset = 0;
    while (offset + 30 <= data.length && view.getUint32(offset, true) === 0x04034b50) {
      var method = view.getUint16(offset + 8, true), nameLength = view.getUint16(offset + 26, true), extraLength = view.getUint16(offset + 28, true);
      var size = view.getUint32(offset + 18, true), nameStart = offset + 30, bodyStart = nameStart + nameLength + extraLength;
      var nameBytes = data.slice(nameStart, nameStart + nameLength);
      if (nameBytes.length === wanted.length && nameBytes.every(function (byte, index) { return byte === wanted[index]; })) {
        if (method !== 0) fail('Test reader only accepts stored ZIP entries.');
        var content = data.slice(bodyStart, bodyStart + size);
        if (typeof TextDecoder === 'function') return new TextDecoder().decode(content);
        return decodeUtf8(content);
      }
      offset = bodyStart + size;
    }
    fail('DOCX package is missing ' + entryName + '.');
  }
  function formulaCountInModel(model) {
    var count = 0;
    (model.pages || []).forEach(function (page) { (page.blocks || []).forEach(function (block) {
      if (block.type === 'paragraph') (block.runs || []).forEach(function (run) { if (run.type === 'math') count += 1; });
      if (block.type === 'table') (block.rows || []).forEach(function (row) { row.forEach(function (cell) {
        (cell || []).forEach(function (run) { if (run.type === 'math') count += 1; });
      }); });
    }); });
    return count;
  }
  function modelFromDom(pageElements, kind, metadata) { return modelFromDomPages(pageElements, kind, metadata); }

  return Object.freeze({
    inlineRunsFromText: inlineRunsFromText,
    mathMlToOmml: mathMlToOmml,
    modelFromBlocks: modelFromBlocks,
    modelFromDom: modelFromDom,
    createDocx: createDocx,
    loadImages: loadImages,
    extractStoredEntry: extractStoredEntry,
    formulaCountInModel: formulaCountInModel
  });
});
