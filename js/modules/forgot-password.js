// ========== JS: Quên mật khẩu ==========
// MÔ PHỎNG: mã hiện trên màn hình, chưa gửi email thật
page((db, m) => {
  m.replaceChildren($('#forgot-view').content.cloneNode(true));
  const send = m.querySelector('#send'),
    reset = m.querySelector('#reset'),
    msg = m.querySelector('.bad');
  let request;

  send.onsubmit = (e) => {
    e.preventDefault();
    const value = send.contact.value.trim();
    const u = db.users.find(
      (x) => x.active && x.email.toLowerCase() === value.toLowerCase(),
    );
    if (!u) {
      reset.hidden = true;
      return (msg.textContent = 'Không tìm thấy tài khoản với thông tin này.');
    }
    const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(
      6,
      '0',
    );
    request = { id: u.id, code, expires: Date.now() + 5 * 60000, tries: 5 };
    reset.reset();
    reset.hidden = false;
    reset.querySelector('.demo').textContent = `Mã demo: ${code} (hết hạn sau 5 phút)`;
    msg.textContent = '';
  };

  reset.onsubmit = (e) => {
    e.preventDefault();
    const { code, password, again } = Object.fromEntries(new FormData(reset));
    if (!request || Date.now() > request.expires || request.tries < 1)
      return (msg.textContent = 'Mã đã hết hiệu lực, hãy gửi lại.');
    if (code !== request.code)
      return (msg.textContent = `Sai mã. Còn ${--request.tries} lần thử.`);
    if (!/^(?=.*\p{L})(?=.*\d)(?=.*[^\p{L}\d]).{8,}$/u.test(password))
      return (msg.textContent = 'Mật khẩu chưa đủ mạnh.');
    if (password !== again) return (msg.textContent = 'Hai mật khẩu không khớp.');
    const u = db.users.find((x) => x.id === request.id);
    u.password = password;
    u.updatedAt = new Date().toISOString();
    save(db);
    request = null;
    send.hidden = reset.hidden = true;
    msg.textContent = 'Đã đổi mật khẩu. Hãy đăng nhập lại.';
  };
});
