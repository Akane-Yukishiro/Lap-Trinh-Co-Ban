page((db, m) => {
  const mine = db.submissions.filter(s => s.userId === me().id);
  const id = new URLSearchParams(location.search).get('id');
  const s = id ? mine.find(x => x.id == id) : mine.at(-1);
  if (!s) return m.textContent = 'Chưa có bài nộp.';
  m.innerHTML = `<h2>Điểm ${s.score}/10 (${esc(s.status)})</h2>` + db.submissionResults.filter(r => r.submissionId === s.id).map(r => {
    const t = db.testCases.find(t => t.id === r.testCaseId);
    return `<div class="card ${r.pass ? 'ok' : 'bad'}"><b>${r.pass ? 'Đạt' : 'Không đạt'}</b><pre>Đầu vào: ${esc(t.input)}\nMong đợi: ${esc(t.expectedOutput)}\nThực tế: ${esc(r.actual)}</pre></div>`;
  }).join('');
});
