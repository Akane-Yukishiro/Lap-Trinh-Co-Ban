// ========== JS: Sandbox viết code ==========
const MONACO = 'https://cdn.jsdelivr.net/npm/monaco-editor@0.52.2/min/vs';
const TEMPLATE =
  '#include <iostream>\nusing namespace std;\n\nint main() {\n    \n    return 0;\n}\n';
const ICON = {
  files: '<path d="M8 3h8l4 4v10H8zM16 3v4h4M8 7H4v14h11v-4"/>',
  test: '<path d="M9 3h6M10 3v6l-5 10a1.5 1.5 0 0 0 1.3 2h11.4a1.5 1.5 0 0 0 1.3-2L14 9V3M7.5 15h9"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1"/>',
};
const icon = (n) =>
  /* HTML */ `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

page((db, m) => {
  const p = db.problems.find(
    (x) => x.id == new URLSearchParams(location.search).get('id') && !x.archived,
  );
  const tests = p ? db.testCases.filter((t) => t.problemId === p.id) : [];
  const key = `code-${me().id}-${p ? p.id : 'free'}`;
  const mine = db.submissions.filter((s) => s.userId === me().id);
  const best = (id) =>
    Math.max(-1, ...mine.filter((s) => s.problemId === id).map((s) => s.score));
  const mark = (id) =>
    best(id) === 10
      ? '<i class="ok" title="Đạt 10/10">✓</i>'
      : best(id) >= 0
        ? /* HTML */ `<i title="Điểm cao nhất">${best(id)}</i>`
        : '';

  const tree = db.topics
    .map(
      (t) =>
        /* HTML */ `<details ${p?.topicId === t.id ? 'open' : ''}>
          <summary>${t.id}. ${esc(t.name)}</summary>
          ${db.problems
            .filter((x) => x.topicId === t.id && !x.archived)
            .map(
              (x) =>
                /* HTML */ `<a class="${x.id === p?.id ? 'on' : ''}" href="?id=${x.id}"
                  ><span>${esc(x.title)}.cpp</span>${mark(x.id)}</a
                >`,
            )
            .join('')}
        </details>`,
    )
    .join('');

  m.innerHTML = /* HTML */ ` <div class="work">
      <div class="activity">
        <button data-act="files" aria-pressed="true" title="Ẩn/hiện danh sách tệp">
          ${icon('files')}
        </button>
        <a href="student-test-result.html" title="Kết quả test">${icon('test')}</a>
        <a href="student-problem-list.html" title="Danh sách bài tập">${icon('list')}</a>
      </div>
      <aside class="explorer">
        <h2>Bài tập</h2>
        <a class="${p ? '' : 'on'}" href="student-code-editor.html"
          ><span>nhap-tu-do.cpp</span></a
        >${tree}
      </aside>
      <section class="editor-area">
        <div class="tabs">
          <span class="tab">main.cpp</span>
          <div class="actions">
            <button id="runBtn" title="Ctrl+Enter">▶ Chạy</button>
            ${p ? '<button id="send" class="primary" title="Ctrl+Shift+Enter">Nộp bài</button>' : ''}
          </div>
        </div>
        <div class="crumbs">
          ${p ? esc(db.topics.find((t) => t.id === p.topicId).name) + ' › ' + esc(p.title) : 'Nháp tự do'}
          › main.cpp
        </div>
        <div class="brief">
          ${p ? /* HTML */ `<b>${esc(p.statement)}</b><span>Chỉ in đúng kết quả, không in lời nhắc như "Nhập n:".</span>` : '<b>Viết thử mã C++ bất kỳ.</b>'}
        </div>
        <div id="editor"></div>
        <div class="panel">
          <div class="panel-tabs" role="tablist">
            <button role="tab" data-tab="problems">Vấn đề <i id="count">0</i></button>
            <button role="tab" data-tab="terminal">Terminal</button>
          </div>
          <div data-pane="problems"><p class="muted">Chưa phát hiện lỗi.</p></div>
          <div data-pane="terminal" class="terminal">
            <pre id="term" aria-live="polite">Nhấn Chạy để biên dịch main.cpp.</pre>
            <label
              >Đầu vào (stdin)<textarea id="stdin" spellcheck="false">
${esc(tests[0]?.input || '')}</textarea>
            </label>
          </div>
        </div>
      </section>
    </div>
    <footer class="status">
      <span id="where">Giả lập trực tuyến: mã được gửi tới wandbox.org</span><span id="busy"></span
      ><span id="pos">Dòng 1, Cột 1</span><span>UTF-8</span><span>C++</span>
    </footer>`;

  const show = (tab) => {
    m.querySelectorAll('[data-tab]').forEach((b) =>
      b.setAttribute('aria-selected', b.dataset.tab === tab),
    );
    m.querySelectorAll('[data-pane]').forEach(
      (el) => (el.hidden = el.dataset.pane !== tab),
    );
  };
  show('terminal');
  if (innerWidth <= 760) {
    $('.explorer').hidden = true;
    $('[data-act=files]').setAttribute('aria-pressed', false);
  }
  m.querySelectorAll('[data-tab]').forEach(
    (b) => (b.onclick = () => show(b.dataset.tab)),
  );
  $('[data-act=files]').onclick = (e) => {
    const hidden = $('.explorer').toggleAttribute('hidden');
    e.currentTarget.setAttribute('aria-pressed', !hidden);
  };

  function start(editor) {
    // Đọc lỗi/cảnh báo dạng "main.cpp:3:5: error: ..." vào bảng Vấn đề
    function problems(log) {
      const list = [
        ...log.matchAll(/^[^:\n]+:(\d+):(\d+): (?:fatal )?(error|warning): (.*)$/gm),
      ].map(([, line, col, type, text]) => ({ line: +line, col: +col, type, text }));
      $('#count').textContent = list.length;
      $('[data-pane=problems]').innerHTML = list.length
        ? list
            .map(
              (x) =>
                /* HTML */ `<button
                  class="issue ${x.type}"
                  data-line="${x.line}"
                  data-col="${x.col}"
                >
                  ${x.type === 'error' ? '⊗' : '⚠'} ${esc(x.text)}
                  <span>[Dòng ${x.line}, Cột ${x.col}]</span>
                </button>`,
            )
            .join('')
        : '<p class="muted">Chưa phát hiện lỗi.</p>';
      m.querySelectorAll('.issue').forEach(
        (b) => (b.onclick = () => editor.goTo(+b.dataset.line, +b.dataset.col)),
      );
      editor.mark(list);
    }

    const step = (total) => (i) =>
      ($('#busy').textContent = `Đang chạy ${i + 1}/${total}…`);
    let running = false;
    async function busy(job) {
      if (running) return;
      running = true;
      const controls = m.querySelectorAll('#runBtn, #send');
      controls.forEach((b) => (b.disabled = true));
      $('#busy').textContent = 'Đang biên dịch…';
      try {
        await job();
      } catch (e) {
        show('terminal');
        $('#term').textContent =
          'Không chạy được: ' +
          e.message +
          '\nKiểm tra kết nối mạng rồi thử lại.';
      }
      $('#busy').textContent = '';
      controls.forEach((b) => (b.disabled = false));
      running = false;
    }

    $('#runBtn').onclick = () =>
      busy(async () => {
        show('terminal');
        $('#term').textContent = '$ g++ main.cpp -o main && ./main\n';
        const r = await Runner.run(
          editor.get(),
          [$('#stdin').value],
          step(1),
        );
        problems(r.compileError);
        const x = r.results[0];
        $('#term').textContent +=
          r.compileError ||
          (x.out + (x.err ? '\n' + x.err : '') || '(không có output)') + '\n\n[Kết thúc]';
      });

    const grade = async () => {
      const g = await Runner.grade(editor.get(), tests, step(tests.length));
      problems(g.compileError);
      return g;
    };

    if (p) {
      $('#send').onclick = () =>
        busy(async () => {
          if (!tests.length) throw new Error('Bài này chưa có bộ test nên chưa thể chấm');
          const code = editor.get(),
            g = await grade();
          const fresh = JSON.parse(localStorage.getItem('db'));
          const id = Date.now(),
            now = new Date().toISOString(),
            stamp = { createdAt: now, updatedAt: now };
          fresh.submissions.push({
            id,
            problemId: p.id,
            userId: me().id,
            code,
            score: g.score,
            status: 'Chờ chấm',
            ...stamp,
          });
          g.results.forEach((r, i) =>
            fresh.submissionResults.push({
              id: id + i,
              submissionId: id,
              ...r,
              ...stamp,
            }),
          );
          save(fresh);
          Ach.code({ score: g.score, problemId: p.id });
          location.href = 'student-test-result.html?id=' + id;
        });
    }

    editor.onKey = (e) => {
      if (!(e.ctrlKey || e.metaKey) || e.key !== 'Enter') return;
      e.preventDefault();
      e.stopPropagation();
      (e.shiftKey ? $('#send') : $('#runBtn'))?.click();
    };
    document.addEventListener('keydown', (e) => editor.onKey(e), true);
  }

  const saved = localStorage.getItem(key) ?? TEMPLATE;
  // Dự phòng khi không tải được Monaco (mất mạng): dùng ô văn bản thường
  const plain = () => {
    $('#editor').innerHTML =
      '<textarea class="plain" spellcheck="false" aria-label="Mã nguồn"></textarea>';
    const box = $('.plain');
    box.value = saved;
    box.oninput = () => localStorage.setItem(key, box.value);
    box.onkeydown = (e) => {
      if (e.key !== 'Tab' || e.shiftKey) return;
      e.preventDefault();
      box.setRangeText('    ', box.selectionStart, box.selectionEnd, 'end');
      box.oninput();
    };
    start({
      get: () => box.value,
      mark: () => {},
      goTo: (line) => {
        const at =
          box.value
            .split('\n')
            .slice(0, line - 1)
            .join('\n').length +
          (line > 1);
        box.focus();
        box.setSelectionRange(at, at);
      },
    });
  };
  if (!window.require) return plain();
  require.config({ paths: { vs: MONACO } });
  require(['vs/editor/editor.main'], () => {
    const ed = monaco.editor.create($('#editor'), {
      value: saved,
      language: 'cpp',
      theme: 'vs-dark',
      automaticLayout: true,
      fontSize: 14,
      minimap: { enabled: innerWidth > 1000 },
    });
    ed.onDidChangeModelContent(() => localStorage.setItem(key, ed.getValue()));
    ed.onDidChangeCursorPosition(
      ({ position: c }) =>
        ($('#pos').textContent = `Dòng ${c.lineNumber}, Cột ${c.column}`),
    );
    start({
      get: () => ed.getValue(),
      mark: (list) =>
        monaco.editor.setModelMarkers(
          ed.getModel(),
          'gcc',
          list.map((x) => ({
            startLineNumber: x.line,
            startColumn: x.col,
            endLineNumber: x.line,
            endColumn: x.col + 1,
            message: x.text,
            severity:
              x.type === 'error'
                ? monaco.MarkerSeverity.Error
                : monaco.MarkerSeverity.Warning,
          })),
        ),
      goTo: (line, column) => {
        ed.setPosition({ lineNumber: line, column });
        ed.revealLineInCenter(line);
        ed.focus();
      },
    });
  }, plain);
});
