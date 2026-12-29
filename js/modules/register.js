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
  m.querySelector('form').onsubmit = (e) => {
    e.preventDefault();
    const { email, password, birth } = Object.fromEntries(new FormData(e.target));
    if (!/^(?=.*\p{L})(?=.*\d)(?=.*[^\p{L}\d]).{8,}$/u.test(password))
      return (msg.textContent =
        'Mật khẩu cần ít nhất 8 ký tự, có chữ cái, số và ký hiệu.');
    if (db.users.some((u) => u.email.toLowerCase() === email.toLowerCase()))
      return (msg.textContent = 'Email này đã được đăng ký.');
    const now = new Date().toISOString();
    const u = {
      id: Date.now(),
      name: email.split('@')[0],
      email,
      password,
      birth,
      role: 'student',
      active: true,
      createdAt: now,
      updatedAt: now,
    };
    db.users.push(u);
    save(db);
    sessionStorage.removeItem('me');
    localStorage.setItem('me', JSON.stringify({ id: u.id, name: u.name, role: u.role }));
    location.href = 'student-problem-list.html';
  };
});
