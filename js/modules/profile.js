// ========== JS: Hồ sơ ==========
page((db, m) => {
  const s = me();
  if (!s) return location.replace('login.html');
  const u = db.users.find((x) => x.id === s.id) || s;
  const key = 'avatar-' + s.id;
  const ach = Ach.load();
  const subs = (db.submissions || []).filter((x) => x.userId === s.id);
  const best = subs.length ? Math.max(...subs.map((x) => x.score)) + '/10' : 'chưa có';
  const role = { student: 'Sinh viên', teacher: 'Giảng viên', admin: 'Quản trị' }[s.role];

  const github = u.github
    ? `<a class="profile-github" href="https://github.com/${esc(u.github)}" target="_blank" rel="noopener noreferrer">@${esc(u.github)} ↗</a>`
    : `<span>Chưa liên kết GitHub</span> <a class="profile-link" href="settings.html#github">Liên kết ngay →</a>`;
  m.innerHTML = `<section class="profile-hero card">
      <img class="pf-ava" alt="Ảnh đại diện" src="${localStorage.getItem(key) || '../img/mascot.jpg'}">
      <div class="profile-info"><p class="profile-kicker">// SINH VIÊN</p><h2>${esc(u.name)}</h2>
      <dl><dt>Họ tên đăng ký</dt><dd>${esc(u.name)}</dd><dt>Vai trò</dt><dd>${role}</dd><dt>Email</dt><dd>${esc(u.email || '')}</dd>
      <dt>Ngày tham gia</dt><dd>${u.createdAt ? new Date(u.createdAt).toLocaleDateString('vi-VN') : 'Không có dữ liệu'}</dd>
      <dt>GitHub</dt><dd>${github}</dd></dl></div>
    </section>
    ${s.role === 'student' ? `<section class="card profile-study"><h3>HỌC TẬP</h3>
      <p>Số lần nộp: <b>${subs.length}</b>. Điểm cao nhất: <b>${best}</b>. Boss đã thắng: <b>${ach.won.length}/12</b>.</p>
      <a class="profile-link" href="achievements.html">Xem thành tựu →</a></section>` : ''}`;
});
