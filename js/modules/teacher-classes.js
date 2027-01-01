// ========== JS: Quản lý lớp ==========
page((db, m) => {
  const classes = db.classes.filter((c) => c.teacherId === me().id);
  const total = db.problems.filter((p) => !p.archived).length;
  const chart = (v) => {
    if (!v.length) return '<small>Chưa nộp bài</small>';
    const pts = v.map((n, i) => [
      v.length > 1 ? (i * 200) / (v.length - 1) : 100,
      55 - n * 5,
    ]);
    return `<svg viewBox="0 0 200 60" role="img" aria-label="Điểm qua các lần nộp: ${v.join(', ')}"><polyline fill="none" stroke="#253a6b" stroke-width="2" points="${pts.join(' ')}"/>${pts.map(([x, y], i) => /* HTML */ `<circle cx="${x}" cy="${y}" r="3"><title>${v[i]}/10</title></circle>`).join('')}</svg>`;
  };
  m.innerHTML =
    /* HTML */ `<form id="create-class" class="card create-class">
      <h2>Tạo lớp học mới</h2>
      <input name="name" required maxlength="60" placeholder="Tên lớp học" />
      <button type="submit">Tạo lớp</button>
    </form>` +
    (classes
      .map(
        (c) =>
          /* HTML */ `<section class="card">
            <h2>${esc(c.name)}</h2>
            ${
              c.studentIds
                .map((id) => {
                  const subs = db.submissions.filter((s) => s.userId === id);
                  const done = new Set(
                    subs
                      .filter(
                        (s) =>
                          s.score === 10 &&
                          db.problems.some((p) => p.id === s.problemId && !p.archived),
                      )
                      .map((s) => s.problemId),
                  ).size;
                  const avg = subs.length
                    ? (subs.reduce((a, s) => a + s.score, 0) / subs.length).toFixed(1)
                    : '–';
                  return `<div class="student"><div><b>${esc(db.users.find((x) => x.id === id)?.name || 'Ẩn danh')}</b>
      <div>Tiến độ ${done}/${total} bài đạt 10. Điểm TB ${avg}, ${subs.length} lượt nộp.</div><progress max="${total}" value="${done}"></progress></div>
      <div><small>Tiến bộ (điểm theo lần nộp)</small>${chart(subs.map((s) => s.score))}</div></div>`;
                })
                .join('') || '<p>Chưa có học sinh vào lớp.</p>'
            }
          </section>`,
      )
      .join('') || '<p>Bạn chưa có lớp nào.</p>');
  $('#create-class').onsubmit = (e) => {
    e.preventDefault();
    const name = e.target.elements.name.value.trim();
    if (!name) return;
    const now = new Date().toISOString();
    db.classes.push({
      id: Date.now(),
      name,
      teacherId: me().id,
      studentIds: [],
      createdAt: now,
      updatedAt: now,
    });
    save(db);
    location.reload();
  };
  m.insertAdjacentHTML(
    'afterbegin',
    Home.banner(
      'Quản lý <span>lớp học</span>',
      'Theo dõi tiến độ và tiến bộ của từng học sinh.',
    ),
  );
  m.insertAdjacentHTML(
    'beforeend',
    Home.stats([
      ['🏫', classes.length, 'Lớp học'],
      ['🎓', new Set(classes.flatMap((c) => c.studentIds)).size, 'Học sinh'],
      ['📚', total, 'Bài tập'],
    ]),
  );
});
