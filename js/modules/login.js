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
    try {
      enter(await (await fire()).login(email, password, keep), keep);
    } catch (err) {
      msg.textContent = 'Đăng nhập thất bại: ' + (err.code || err.message);
    }
  };
});
