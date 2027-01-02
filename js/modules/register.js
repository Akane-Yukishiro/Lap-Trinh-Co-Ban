// ========== JS: Đăng ký ==========
// ===== TRANG ĐĂNG KÝ =====
page((db, m) => {
  m.replaceChildren($('#register-view').content.cloneNode(true));
  const msg = m.querySelector('.bad');
  let role = 'student';
  const description = $('#register-description');
  const roleInput = $('#register-role');
  const teacherCodeWrap = $('#teacher-code-wrap');
  const setRole = (value) => {
    role = value === 'teacher' ? 'teacher' : 'student';
    roleInput.value = role;
    description.textContent =
      role === 'teacher'
        ? 'Tạo tài khoản giảng viên để quản lý lớp học và bài tập'
        : 'Tạo tài khoản miễn phí để luyện lập trình C++';
    teacherCodeWrap.hidden = role !== 'teacher';
    m.querySelectorAll('[data-role]').forEach((button) => {
      const selected = button.dataset.role === role;
      button.setAttribute('aria-selected', selected);
      button.tabIndex = selected ? 0 : -1;
    });
  };
  m.querySelectorAll('[data-role]').forEach((button) => {
    button.onclick = () => setRole(button.dataset.role);
  });
  setRole('student');
  $('#birth').max = new Date().toISOString().slice(0, 10);
  // Nút Hiện / Ẩn mật khẩu
  $('#eye').onclick = () => {
    const show = $('#password').type === 'password';
    $('#password').type = show ? 'text' : 'password';
    $('#eye').textContent = show ? 'Ẩn' : 'Hiện';
  };
  setupSocial(db, m.querySelectorAll('[data-social]'), msg, () => role);
  // Xử lý khi gửi form đăng ký
  m.querySelector('form').onsubmit = async (e) => {
    e.preventDefault();
    const { email, password, birth, role: chosenRole, teacherCode } =
      Object.fromEntries(new FormData(e.target));
    const normalizedEmail = email.trim().toLowerCase();
    if (!/^(?=.*\p{L})(?=.*\d)(?=.*[^\p{L}\d]).{8,}$/u.test(password))
      return (msg.textContent =
        'Mật khẩu cần ít nhất 8 ký tự, có chữ cái, số và ký hiệu.');
    const freshDb = JSON.parse(localStorage.getItem('db') || 'null') || db;
    if (!Array.isArray(freshDb.users)) freshDb.users = [];
    if (
      freshDb.users.some(
        (u) => (u.email || '').trim().toLowerCase() === normalizedEmail,
      )
    )
      return (msg.textContent = 'Email này đã được đăng ký.');
    const now = new Date().toISOString();
    const u = {
      id: Date.now(),
      name: normalizedEmail.split('@')[0],
      email: normalizedEmail,
      password,
      birth,
      role: chosenRole === 'teacher' ? 'teacher' : 'student',
      active: true,
      createdAt: now,
      updatedAt: now,
      ...(chosenRole === 'teacher' && teacherCode.trim()
        ? { teacherCode: teacherCode.trim() }
        : {}),
    };
    freshDb.users.push(u);
    save(freshDb);
    sessionStorage.removeItem('me');
    localStorage.setItem('me', JSON.stringify({ id: u.id, name: u.name, role: u.role }));
    location.href =
      u.role === 'teacher' ? 'teacher-dashboard.html' : 'student-dashboard.html';
  };
});
