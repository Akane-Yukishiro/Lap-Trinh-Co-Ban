page((db, m) => {
  // HTML nằm trong <template id="login-view"> của pages/login.html
  m.replaceChildren($('#login-view').content.cloneNode(true));

  // Video YouTube: tự chạy tắt tiếng, trừ khi máy bật giảm chuyển động
  const auto = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1;
  m.querySelector('.yt').src = `https://www.youtube.com/embed/w-RMbt2FZnU?autoplay=${auto}&mute=1&loop=1&playlist=w-RMbt2FZnU&playsinline=1`;

  const msg = m.querySelector('.bad');
  m.querySelectorAll('[data-social]').forEach(b => b.onclick = () => msg.textContent = `Bản demo chưa hỗ trợ đăng nhập bằng ${b.dataset.social}.`);
  $('#eye').onclick = () => {
    const show = $('#password').type === 'password';
    $('#password').type = show ? 'text' : 'password';
    $('#eye').textContent = show ? 'Ẩn' : 'Hiện';
    $('#eye').setAttribute('aria-pressed', show);
  };
  m.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const { email, password, keep } = Object.fromEntries(new FormData(e.target));
    const u = db.users.find(x => x.email === email && x.password === password && x.active);
    if (!u) return msg.textContent = 'Sai thông tin hoặc tài khoản bị khóa.';
    localStorage.removeItem('me');
    sessionStorage.removeItem('me');
    (keep ? localStorage : sessionStorage).setItem('me', JSON.stringify({ id: u.id, name: u.name, role: u.role }));
    location.href = { student: 'student-problem-list', teacher: 'teacher-grading', admin: 'admin-dashboard' }[u.role] + '.html';
  };
});
