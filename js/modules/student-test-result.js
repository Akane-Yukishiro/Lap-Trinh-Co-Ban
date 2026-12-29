// ========== JS: Kết quả test ==========
page((db, m) => {
  const mine = db.submissions.filter((s) => s.userId === me().id);
  const id = new URLSearchParams(location.search).get('id');
  const s = id ? mine.find((x) => x.id == id) : mine.at(-1);
  if (!s)
    return (m.innerHTML =
      '<p>Chưa có bài nộp. <a href="student-problem-list.html">Chọn một bài để làm</a>.</p>');

  const title = (x) =>
    db.problems.find((p) => p.id === x.problemId)?.title || 'Bài đã xóa';
  const results = db.submissionResults.filter((r) => r.submissionId === s.id);
  const passed = results.filter((r) => r.pass).length;
  const cases = results
    .map((r, i) => {
      const t = db.testCases.find((t) => t.id === r.testCaseId);
      return `<div class="card ${r.pass ? 'ok' : 'bad'}"><b>Test ${i + 1}: ${r.pass ? 'Đạt' : 'Không đạt'}</b>
      <dl><dt>Đầu vào</dt><dd><pre>${esc(t?.input.trim() ? t.input : '(không có)')}</pre></dd>
      <dt>Đầu ra mong đợi</dt><dd><pre>${esc(t?.expectedOutput ?? '')}</pre></dd>
      <dt>Đầu ra của bạn</dt><dd><pre>${esc(r.actual.trim() ? r.actual : '(không có)')}</pre></dd></dl></div>`;
    })
    .join('');

  m.innerHTML = /* HTML */ ` <section
      class="score ${s.score === 10 ? 'ok' : s.score >= 5 ? 'mid' : 'bad'}"
    >
      <b>${s.score}<small>/10</small></b>
      <div>
        <h2>${esc(title(s))}</h2>
        <p>Đúng ${passed}/${results.length} test. Trạng thái: ${esc(s.status)}</p>
        <progress max="${results.length || 1}" value="${passed}">
          ${passed}/${results.length}
        </progress>
        <p>
          <a href="student-code-editor.html?id=${s.problemId}"
            >${s.score === 10 ? 'Xem lại mã' : 'Sửa mã và nộp lại'}</a
          >
        </p>
      </div>
    </section>
    ${cases || '<p>Bài nộp này không có kết quả test chi tiết.</p>'}
    <details>
      <summary>Mã đã nộp</summary>
      <pre>${esc(s.code)}</pre>
    </details>
    <h2>Lịch sử nộp bài</h2>
    <ul class="history">
      ${[...mine]
        .reverse()
        .map(
          (x) =>
            /* HTML */ `<li>
              <a href="?id=${x.id}" ${x.id === s.id ? ' aria-current="true"' : ''}
                ><span>${esc(title(x))}</span><b>${x.score}/10</b
                ><small>${new Date(x.createdAt).toLocaleString('vi-VN')}</small></a
              >
            </li>`,
        )
        .join('')}
    </ul>`;
});
