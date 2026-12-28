// Trang khách: xem thử đề bài mẫu, mỗi chủ đề một bài (chỉ đọc)
page((db, m) => {
  const samples = db.topics
    .map(topic => ({ topic, problem: db.problems.find(p => p.topicId === topic.id && !p.archived) }))
    .filter(s => s.problem);
  if (!samples.length) return m.textContent = 'Chưa có đề bài mẫu.';
  m.innerHTML = '<p>Mỗi chủ đề một đề mẫu. Chọn đề để xem yêu cầu và ví dụ.</p><div class="split"><div class="list"></div><article class="card"></article></div>';

  const draw = () => {
    const current = samples.find(s => '#p' + s.problem.id === location.hash) || samples[0];
    const { topic, problem } = current;
    const test = db.testCases.find(t => t.problemId === problem.id); // chỉ lộ test đầu làm ví dụ
    const link = me()?.role === 'student' ? `student-code-editor.html?id=${problem.id}` : 'login.html';
    $('.list').innerHTML = samples.map(s => `<a href="#p${s.problem.id}" ${s === current ? 'aria-current="true"' : ''}>${esc(s.problem.title)}</a>`).join('');
    $('article').innerHTML = `<small>${esc(topic.name)} · ${esc(problem.difficulty)}</small><h2>${esc(problem.title)}</h2>
      <h3>Yêu cầu</h3><p>${esc(problem.statement)}</p><p>Đọc dữ liệu từ bàn phím, in đúng kết quả, không in thêm chữ thừa.</p>
      <h3>Ví dụ</h3><div class="io"><div><b>Input</b><pre>${esc(test?.input.trim() || '(không có)')}</pre></div><div><b>Output</b><pre>${esc(test?.expectedOutput ?? '')}</pre></div></div>
      <button id="copy">Sao chép input</button> <a href="${link}">Làm bài này</a>`;
    $('#copy').onclick = async e => {
      const button = e.currentTarget;
      try { await navigator.clipboard.writeText(test?.input ?? ''); button.textContent = 'Đã sao chép'; }
      catch { button.textContent = 'Không sao chép được'; }
    };
  };
  addEventListener('hashchange', draw);
  draw();
});
