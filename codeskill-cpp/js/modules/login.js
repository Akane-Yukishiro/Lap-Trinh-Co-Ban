page((db, m) => {
  m.innerHTML = '<form><input name="email" type="email" required placeholder="Email"><input name="password" type="password" required placeholder="Mật khẩu"><button>Đăng nhập</button><p class="bad"></p></form>';
  m.querySelector('form').onsubmit = e => {
    e.preventDefault();
    const { email, password } = Object.fromEntries(new FormData(e.target));
    const u = db.users.find(x => x.email === email && x.password === password && x.active);
    if (!u) return m.querySelector('.bad').textContent = 'Sai thông tin hoặc tài khoản bị khóa.';
    localStorage.setItem('me', JSON.stringify({ id: u.id, name: u.name, role: u.role }));
    location.href = { student: 'student-problem-list', teacher: 'teacher-grading', admin: 'admin-dashboard' }[u.role] + '.html';
  };
});
