// ========== JS: Bảng điều khiển sinh viên ==========
page((db, m) => {
  const user = me();
  const mine = db.submissions.filter((s) => s.userId === user.id);
  // Cấp thành tựu cho các bài đã nộp trước khi có tính năng này
  mine.forEach((s) =>
    Ach.code({ score: s.score, problemId: s.problemId, at: s.createdAt }, true),
  );
  const st = Ach.load();
  const problems = db.problems.filter((p) => !p.archived);
  const done = new Set(mine.map((s) => s.problemId));
  const avg = (a) =>
    a.length ? (a.reduce((x, y) => x + y, 0) / a.length).toFixed(1) : '–';
  const pct = (a, b) => (b ? Math.min(100, Math.round((100 * a) / b)) : 0);
  const got = Ach.LIST.filter((a) => st.got[a.id]).length;

  const points = (v, w, h) =>
    v
      .map(
        (n, i) =>
          `${v.length > 1 ? (i * w) / (v.length - 1) : w / 2},${h - (n / 10) * h}`,
      )
      .join(' ');
  const spark = (v) =>
    /* HTML */ `<svg viewBox="-4 -4 168 48" aria-hidden="true">
      ${
        v.length
          ? /* HTML */ `<polyline points="${points(v.slice(-10), 160, 40)}" />${points(
                v.slice(-10),
                160,
                40,
              )
                .split(' ')
                .map(
                  (p) =>
                    /* HTML */ `<circle
                      cx="${p.split(',')[0]}"
                      cy="${p.split(',')[1]}"
                      r="3"
                    />`,
                )
                .join('')}`
          : '<line x1="0" y1="40" x2="160" y2="40"/>'
      }
    </svg>`;
  const stat = (cls, value, label, v) =>
    /* HTML */ `<article class="stat ${cls}">
      <b>${value}</b><span>${label}</span>${spark(v)}
    </article>`;
  const meter = (label, value, p) =>
    /* HTML */ `<div>
      <span>${label}</span><b>${value}</b><i><u style="width:${p}%"></u></i>
    </div>`;
  const link = (href, icon, name, a, al, b, bl, cls) =>
    /* HTML */ `<a class="tile ${cls}" href="${href}.html"
      ><strong><em>${icon}</em>${name}</strong><span><b>${a}</b>${al}</span
      ><span><b>${b}</b>${bl}</span></a
    >`;

  const codeScores = mine.map((s) => s.score),
    quizScores = st.quiz.map((q) => q.score);
  const menu = [
    ['student-dashboard', '🏠', 'Bảng điều khiển'],
    ['student-problem-list', '📚', 'Danh sách bài tập'],
    ['student-code-editor', '💻', 'Sandbox'],
    ['student-program-quiz', '⚔️', 'Trắc nghiệm'],
    ['student-test-result', '✅', 'Kết quả test'],
    ['student-code-explain', '💡', 'Giải thích code'],
    ['chat', '💬', 'Trò chuyện'],
  ];

  m.innerHTML = /* HTML */ ` <aside class="side">
      <h2>Thành tựu <span>${got}/${Ach.LIST.length}</span></h2>
      <ul>
        ${Ach.LIST.map(
          (a) =>
            /* HTML */ `<li class="${st.got[a.id] ? 'on' : ''}">
              <em>${st.got[a.id] ? a.icon : '🔒'}</em
              ><span><b>${a.name}</b><small>${a.how}</small></span>
            </li>`,
        ).join('')}
      </ul>
      <button id="preview">Xem thử hiệu ứng</button>
    </aside>
    <div class="content">
      ${Home.hero(
        `Chào ${esc(user.name || 'bạn')}`,
        'Chinh phục <span>C++</span> mỗi ngày',
        'Chọn bài, viết code và leo từng bậc thành tựu.',
        'student-problem-list.html',
        'Tìm bài tập theo tên',
        [
          ['student-problem-list', '📚', 'Bài tập'],
          ['student-code-editor', '💻', 'Sandbox'],
          ['student-program-quiz', '⚔️', 'Trắc nghiệm'],
          ['student-test-result', '✅', 'Kết quả'],
          ['chat', '💬', 'Lớp học'],
        ],
      )}
      ${
        (db.comments || []).some((c) => c.studentId === user.id)
          ? Home.section(
              'Nhận xét của giảng viên',
              'Góp ý dành riêng cho bạn.',
              db.comments
                .filter((c) => c.studentId === user.id)
                .reverse()
                .slice(0, 5)
                .map(
                  (c) =>
                    /* HTML */ `<p class="note">
                      <b
                        >${esc(db.users.find((x) => x.id === c.teacherId)?.name || 'Giảng viên')}:</b
                      >
                      ${esc(c.text)}
                    </p>`,
                )
                .join(''),
            )
          : ''
      }
      ${Home.section(
        'Bài tập mới nhất',
        'Thử sức với các bài vừa được thêm.',
        `<div class="grid3">${[...problems]
          .reverse()
          .slice(0, 6)
          .map((p) =>
            Home.card(
              'student-code-editor.html?id=' + p.id,
              '⌨️',
              p.difficulty,
              p.title,
              p.statement,
              done.has(p.id) ? 'Đã nộp' : 'Chưa làm',
            ),
          )
          .join('')}</div>`,
        'student-problem-list',
        'Xem tất cả',
      )}
      <section class="stats">
        ${stat('blue', mine.length, 'Lượt nộp code', codeScores)}
        ${stat('sky', avg(codeScores), 'Điểm code trung bình', codeScores)}
        ${stat('yellow', `${st.won.length}/12`, 'Boss đã hạ', quizScores)}
        ${stat('red', `${got}/${Ach.LIST.length}`, 'Thành tựu', quizScores)}
      </section>
      <section class="panel">
        <header>
          <div>
            <h2>Điểm qua các lần làm bài</h2>
            <p><i class="k1"></i>Code <i class="k2"></i>Trắc nghiệm</p>
          </div>
          <div class="range">
            ${[
              [7, '7 ngày'],
              [30, '30 ngày'],
              [0, 'Tất cả'],
            ]
              .map(([d, n]) => /* HTML */ `<button data-days="${d}">${n}</button>`)
              .join('')}
          </div>
        </header>
        <div id="chart"></div>
        <div class="meters">
          ${meter('Bài code đã làm', `${done.size}/${problems.length}`, pct(done.size, problems.length))}
          ${meter('Bài đạt 10 điểm', `${st.code10.length}/${problems.length}`, pct(st.code10.length, problems.length))}
          ${meter('Chủ đề đã thắng', `${st.won.length}/12`, pct(st.won.length, 12))}
          ${meter('Thành tựu', `${pct(got, Ach.LIST.length)}%`, pct(got, Ach.LIST.length))}
        </div>
      </section>
      <section class="tiles">
        ${link('student-problem-list', '📚', 'Bài tập', problems.length, 'tổng số', problems.length - problems.filter((p) => done.has(p.id)).length, 'chưa làm', 'blue')}
        ${link('student-program-quiz', '⚔️', 'Trắc nghiệm', st.quiz.length, 'lượt đấu', st.won.length, 'chủ đề thắng', 'sky')}
        ${link('student-test-result', '✅', 'Kết quả', mine.length, 'lượt nộp', codeScores.length ? Math.max(...codeScores) : '–', 'điểm cao nhất', 'yellow')}
        ${link('student-code-editor', '💻', 'Sandbox', done.size, 'bài đã thử', mine.filter((s) => s.status === 'Chờ chấm').length, 'chờ chấm', 'red')}
      </section>
    </div>`;

  function chart(days) {
    m.querySelectorAll('[data-days]').forEach((b) =>
      b.setAttribute('aria-pressed', Number(b.dataset.days) === days),
    );
    const since = days ? Date.now() - days * 864e5 : 0;
    const all = [
      ...mine.map((s) => ({ t: Date.parse(s.createdAt), n: s.score, k: 'k1' })),
      ...st.quiz.map((q) => ({ t: Date.parse(q.at), n: q.score, k: 'k2' })),
    ]
      .filter((x) => x.t >= since)
      .sort((a, b) => a.t - b.t);
    if (!all.length)
      return ($('#chart').innerHTML =
        '<p class="empty">Chưa có bài nào trong khoảng này. Làm một bài để vẽ biểu đồ.</p>');
    const W = 900,
      H = 240,
      x = (i) => (all.length > 1 ? 40 + (i * (W - 56)) / (all.length - 1) : W / 2),
      y = (n) => 16 + ((10 - n) * (H - 44)) / 10;
    const series = (k) => {
      const p = all.map((d, i) => (d.k === k ? [x(i), y(d.n)] : null)).filter(Boolean);
      return (
        `<polyline class="${k}" points="${p.join(' ')}"/>` +
        p
          .map(([a, b]) => /* HTML */ `<circle class="${k}" cx="${a}" cy="${b}" r="4" />`)
          .join('')
      );
    };
    $('#chart').innerHTML = /* HTML */ `<svg
      viewBox="0 0 ${W} ${H}"
      role="img"
      aria-label="Biểu đồ điểm"
    >
      ${[0, 2, 4, 6, 8, 10].map((n) => /* HTML */ `<line x1="40" x2="${W - 16}" y1="${y(n)}" y2="${y(n)}" /><text x="14" y="${y(n) + 4}">${n}</text>`).join('')}${series('k1')}${series('k2')}
      <text x="40" y="${H - 4}">Lần làm: cũ → mới</text>
    </svg>`;
  }
  m.querySelectorAll('[data-days]').forEach(
    (b) => (b.onclick = () => chart(Number(b.dataset.days))),
  );
  chart(0);
  $('#preview').onclick = Ach.preview;
  Ach.flush();
});
