// ========== JS: Phân tích năng lực ==========
page((db, m) => {
  const u = me();
  db.comments ||= [];
  const ids = [
    ...new Set(
      db.classes.filter((c) => c.teacherId === u.id).flatMap((c) => c.studentIds),
    ),
  ];
  const card = (id) => {
    const subs = db.submissions.filter((s) => s.userId === id);
    const topics = db.topics
      .map((t) => {
        const best = {};
        subs.forEach((s) => {
          if (db.problems.find((p) => p.id === s.problemId)?.topicId === t.id)
            best[s.problemId] = Math.max(best[s.problemId] || 0, s.score);
        });
        const v = Object.values(best);
        return v.length
          ? /* HTML */ `<div class="row">
              <span style="width:180px">${esc(t.name)}</span
              ><progress
                max="10"
                value="${v.reduce((a, b) => a + b, 0) / v.length}"
              ></progress
              ><small>${(v.reduce((a, b) => a + b, 0) / v.length).toFixed(1)}/10</small>
            </div>`
          : '';
      })
      .join('');
    const old = db.comments
      .filter((c) => c.studentId === id && c.teacherId === u.id)
      .reverse();
    return `<form class="card" data-id="${id}"><h2>${esc(db.users.find((x) => x.id === id)?.name || 'Ẩn danh')}</h2>
      ${topics || '<p>Chưa nộp bài.</p>'}
      <textarea name="text" rows="3" placeholder="Nhận xét cho học sinh này" required maxlength="1000"></textarea><button>Gửi nhận xét</button>
      ${old.map((c) => /* HTML */ `<p class="note"><small>${new Date(c.createdAt).toLocaleString('vi-VN')}</small><br />${esc(c.text)}</p>`).join('')}</form>`;
  };
  const draw = () =>
    (m.innerHTML =
      Home.banner(
        'Phân tích <span>năng lực</span>',
        'Xem điểm theo chủ đề và nhận xét từng học sinh.',
      ) +
      (ids.map(card).join('') || '<p>Chưa có học sinh nào trong lớp của bạn.</p>') +
      Home.stats([
        ['🎓', ids.length, 'Học sinh'],
        ['💬', db.comments.filter((c) => c.teacherId === u.id).length, 'Nhận xét đã gửi'],
      ]));
  m.onsubmit = (e) => {
    e.preventDefault();
    const text = e.target.elements.text.value.trim();
    if (!text) return;
    const fresh = JSON.parse(localStorage.getItem('db')),
      now = new Date().toISOString();
    (fresh.comments ||= []).push({
      id: Date.now(),
      teacherId: u.id,
      studentId: fresh.users.find((x) => String(x.id) === e.target.dataset.id)?.id,
      text,
      createdAt: now,
      updatedAt: now,
    });
    save(fresh);
    db = fresh;
    draw();
  };
  draw();
});
