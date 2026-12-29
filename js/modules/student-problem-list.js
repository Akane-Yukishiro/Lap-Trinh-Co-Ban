// ========== JS: Danh sách bài tập ==========
page((db, m) => {
  m.replaceChildren($('#list-view').content.cloneNode(true));

  // Web không tự biết máy đã cài VS Code hay chưa, nên người dùng tự xác nhận
  const box = m.querySelector('.vscode');
  const setDone = (done) => {
    box.classList.toggle('done', done);
    $('#installed').textContent = done ? 'Xem lại video cài VS Code' : 'Tôi đã cài rồi';
  };
  setDone(!!localStorage.getItem('hasVSCode'));
  $('#installed').onclick = () => {
    const done = !box.classList.contains('done');
    done ? localStorage.setItem('hasVSCode', '1') : localStorage.removeItem('hasVSCode');
    setDone(done);
  };

  const mine = db.submissions.filter((s) => s.userId === me().id);
  const card = (p) => {
    const last = mine.filter((s) => s.problemId === p.id).at(-1);
    return `<a class="item" href="student-code-editor.html?id=${p.id}">
      <span class="thumb t${p.topicId % 4}">${esc(p.title)}<img src="../img/problems/${p.id}.jpg" alt="Các bước làm trên VS Code: ${esc(p.statement)}" onerror="this.onerror=function(){this.remove()};this.src='../img/problems/${p.id}.svg'"></span>
      <b>${esc(p.title)}</b>
      <span class="level">${esc(p.difficulty)}</span>
      <small>${last ? esc(last.status) : 'Chưa làm'}</small></a>`;
  };

  const draw = () => {
    const level = $('#level').value,
      q = $('#search').value.trim().toLowerCase();
    $('#list').innerHTML =
      db.topics
        .map((t, i) => {
          const items = db.problems.filter(
            (p) =>
              p.topicId === t.id &&
              !p.archived &&
              (!level || p.difficulty === level) &&
              p.title.toLowerCase().includes(q),
          );
          return items.length
            ? /* HTML */ `<section>
                <h2>${i + 1}. ${esc(t.name)}</h2>
                <div class="grid">${items.map(card).join('')}</div>
              </section>`
            : '';
        })
        .join('') || '<p>Không có bài phù hợp.</p>';
  };
  $('#level').onchange = $('#search').oninput = draw;
  $('#search').value = new URLSearchParams(location.search).get('q') || '';
  draw();
});
