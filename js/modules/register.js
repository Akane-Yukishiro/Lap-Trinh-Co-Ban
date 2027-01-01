// ========== JS: Đăng ký ==========
// ===== TRANG ĐĂNG KÝ =====
page((db, m) => {
  m.replaceChildren($('#register-view').content.cloneNode(true));
  const msg = m.querySelector('.bad');
  $('#birth').max = new Date().toISOString().slice(0, 10);
  // Nút Hiện / Ẩn mật khẩu
  $('#eye').onclick = () => {
    const show = $('#password').type === 'password';
    $('#password').type = show ? 'text' : 'password';
    $('#eye').textContent = show ? 'Ẩn' : 'Hiện';
  };
  setupSocial(db, m.querySelectorAll('[data-social]'), msg);
  // Xử lý khi gửi form đăng ký
  m.querySelector('form').onsubmit = async (e) => {
    e.preventDefault();
    const { email, password } = Object.fromEntries(new FormData(e.target));
    if (!/^(?=.*\p{L})(?=.*\d)(?=.*[^\p{L}\d]).{8,}$/u.test(password))
      return (msg.textContent =
        'Mật khẩu cần ít nhất 8 ký tự, có chữ cái, số và ký hiệu.');
    try {
      enter(await (await fire()).register(email.split('@')[0], email, password));
    } catch (err) {
      msg.textContent = 'Đăng ký thất bại: ' + (err.code || err.message);
    }
  };
});
