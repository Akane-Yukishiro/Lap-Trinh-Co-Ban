page((db, m) => {
  m.innerHTML = '<form><input name="email" type="email" required placeholder="Email"><input name="password" type="password" required placeholder="Mật khẩu"><button>Đăng nhập</button><p class="bad" role="alert"></p></form><p>Chưa có tài khoản? <a href="register.html">Đăng ký</a></p>';
  m.querySelector('form').onsubmit = async e => {
    e.preventDefault();
    const { email, password } = Object.fromEntries(new FormData(e.target));
    try {
      signIn(await (await fb).login(email.trim(), password));
    } catch (error) {
      m.querySelector('.bad').textContent = 'Không đăng nhập được: ' + (error.code || error.message);
    }
  };
});
