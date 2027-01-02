// ========== JS: Đăng nhập ==========
// ===== TRANG ĐĂNG NHẬP =====
page((db, m) => {
  // HTML nằm trong <template id="login-view"> của pages/login.html
  m.replaceChildren($('#login-view').content.cloneNode(true));

  // Video YouTube: tự chạy, tắt tiếng, lặp lại, không có nút điều khiển
  m.querySelector('.yt').src =
    'https://www.youtube.com/embed/w-RMbt2FZnU?autoplay=1&mute=1&loop=1&playlist=w-RMbt2FZnU&controls=0&disablekb=1&fs=0&playsinline=1';

  const msg = m.querySelector('.bad');
  setupSocial(db, m.querySelectorAll('[data-social]'), msg);
  // Nút Hiện / Ẩn mật khẩu
  $('#eye').onclick = () => {
    const show = $('#password').type === 'password';
    $('#password').type = show ? 'text' : 'password';
    $('#eye').textContent = show ? 'Ẩn' : 'Hiện';
    $('#eye').setAttribute('aria-pressed', show);
  };
  // Xử lý khi bấm Đăng nhập
  m.querySelector('form').onsubmit = async (e) => {
    e.preventDefault();
    const { email, password, keep } = Object.fromEntries(new FormData(e.target));
    const normalizedEmail = email.trim().toLowerCase();
    const freshDb = JSON.parse(localStorage.getItem('db') || 'null') || db;
    const users = Array.isArray(freshDb.users) ? freshDb.users : [];
    const u = users.find(
      (x) =>
        (x.email || '').trim().toLowerCase() === normalizedEmail &&
        x.password === password &&
        x.active,
    );
    if (!u) return (msg.textContent = 'Sai thông tin hoặc tài khoản bị khóa.');
    localStorage.removeItem('me');
    sessionStorage.removeItem('me');
    const role = u.role === 'GIÁO VIÊN' ? 'teacher' : u.role;
    (keep ? localStorage : sessionStorage).setItem(
      'me',
      JSON.stringify({ id: u.id, name: u.name, role }),
    );
    location.href =
      {
        student: 'student-problem-list',
        teacher: 'teacher-dashboard',
        admin: 'admin-dashboard',
      }[role] + '.html';
  };
});
