page((db, m) => {
  m.innerHTML = '<select id="level"><option value="">Mọi độ khó</option><option>Dễ</option><option>Trung bình</option></select><div id="list"></div>';
  const draw = () => {
    const level = $('#level').value;
    $('#list').innerHTML = db.topics.map(t => {
      const items = db.problems.filter(p => p.topicId === t.id && !p.archived && (!level || p.difficulty === level));
      return items.length ? `<h2>${t.id}. ${esc(t.name)}</h2>` + items.map(p => `<a class="card" href="student-code-editor.html?id=${p.id}">${esc(p.title)} (${esc(p.difficulty)})</a>`).join('') : '';
    }).join('') || '<p>Không có bài phù hợp.</p>';
  };
  $('#level').onchange = draw; draw();
});
