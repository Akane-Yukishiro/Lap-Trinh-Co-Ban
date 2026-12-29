// ========== JS: Đề bài mẫu ==========
page((db, m) => {
  m.replaceChildren($('#samples-view').content.cloneNode(true));
  // Lấy bài đầu tiên của mỗi phần trong db.json
  m.querySelector('.parts').innerHTML = db.topics
    .map((t, i) => {
      const p = db.problems.find((x) => x.topicId === t.id && !x.archived);
      if (!p) return '';
      const test = db.testCases.find((x) => x.problemId === p.id);
      return `<li><small>Phần ${i + 1} · ${esc(t.name)}</small><h2>${esc(p.title)}</h2><p>${esc(p.statement)}</p>
      ${
        test
          ? /* HTML */ `<div class="io">
              <b>Đầu vào</b>
              <pre>${esc(test.input || '(không có)')}</pre>
              <b>Đầu ra</b>
              <pre>${esc(test.expectedOutput)}</pre>
            </div>`
          : ''
      }
      <small>${esc(p.difficulty)}</small></li>`;
    })
    .join('');
});
