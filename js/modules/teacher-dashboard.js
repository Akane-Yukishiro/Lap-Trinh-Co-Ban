// ========== JS: Bảng điều khiển giáo viên ==========
page((db, m) => {
  const u = me(),
    q = (new URLSearchParams(location.search).get('q') || '').toLowerCase();
  const classes = db.classes.filter((c) => c.teacherId === u.id);
  const students = new Set(classes.flatMap((c) => c.studentIds));
  const problems = db.problems.filter((p) => !p.archived);
  const name = (id) => db.users.find((x) => x.id === id)?.name || 'Ẩn danh';
  const title = (id) => db.problems.find((p) => p.id === id)?.title || 'Bài đã xóa';
  const subs = db.submissions
    .filter((s) => (name(s.userId) + ' ' + title(s.problemId)).toLowerCase().includes(q))
    .reverse()
    .slice(0, 6);
  const grid = (items, empty) =>
    items.length
      ? /* HTML */ `<div class="grid3">${items.join('')}</div>`
      : /* HTML */ `<p>${empty}</p>`;
  m.innerHTML =
    Home.hero(
      `Chào ${esc(u.name)}`,
      'Dẫn dắt <span>lớp học</span> lập trình của bạn',
      'Soạn bài, chấm điểm và theo dõi tiến bộ của từng học sinh.',
      'teacher-dashboard.html',
      'Tìm bài nộp theo học sinh hoặc tên bài',
      [
        ['teacher-problem-manage', '📚', 'Bài tập'],
        ['teacher-grading', '📝', 'Chấm bài'],
        ['teacher-classes', '🏫', 'Lớp học'],
        ['teacher-analysis', '📈', 'Phân tích'],
        ['chat', '💬', 'Trò chuyện'],
      ],
    ) +
    Home.section(
      q ? 'Kết quả tìm kiếm' : 'Bài nộp mới nhất',
      'Chọn một bài để vào trang chấm.',
      grid(
        subs.map((s) =>
          Home.card(
            'teacher-grading.html',
            '💻',
            s.status,
            title(s.problemId),
            name(s.userId),
            `${s.score}/10`,
          ),
        ),
        'Không có bài nộp phù hợp.',
      ),
      'teacher-grading',
      'Xem tất cả',
    ) +
    Home.section(
      'Lớp của bạn',
      'Xem tiến độ từng học sinh trong lớp.',
      grid(
        classes.map((c) =>
          Home.card(
            'teacher-classes.html',
            '🏫',
            'Lớp',
            c.name,
            `${c.studentIds.length} học sinh`,
            'Xem tiến độ',
          ),
        ),
        'Bạn chưa có lớp. Tạo lớp ở mục Trò chuyện.',
      ),
    ) +
    Home.stats([
      ['🏫', classes.length, 'Lớp học'],
      ['🎓', students.size, 'Học sinh'],
      ['📚', problems.length, 'Bài tập'],
      [
        '⏳',
        db.submissions.filter((s) => s.status === 'Chờ chấm').length,
        'Bài chờ chấm',
      ],
    ]);
});
