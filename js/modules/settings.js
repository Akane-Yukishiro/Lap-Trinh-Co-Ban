// ========== JS: Cài đặt ==========
page((db, m) => {
  const session = me();
  if (!session) return location.replace('login.html');
  const user = db.users.find((x) => x.id === session.id);
  if (!user) return location.replace('login.html');
  const avatarKey = 'avatar-' + user.id;
  const currentMe = () => {
    const raw = sessionStorage.getItem('me') || localStorage.getItem('me');
    return raw ? JSON.parse(raw) : null;
  };
  const updateMe = (name) => {
    const meNow = currentMe();
    if (!meNow) return;
    const next = { ...meNow, name };
    if (sessionStorage.getItem('me')) sessionStorage.setItem('me', JSON.stringify(next));
    else localStorage.setItem('me', JSON.stringify(next));
    const strong = document.querySelector('.student-status-copy strong');
    if (strong) strong.textContent = name;
  };
  const githubUsername = (value) => {
    const v = value.trim();
    const url = v.match(/(?:https?:\/\/)?(?:www\.)?github\.com\/([^/?#]+)/i);
    if (url) return url[1];
    return /^[A-Za-z0-9-]{1,39}$/.test(v) ? v : '';
  };

  m.innerHTML = /* HTML */ `
    <section class="settings-grid">
      <article class="settings-card" id="avatar">
        <p class="settings-kicker">// AVATAR</p><h2>THAY ĐỔI ẢNH ĐẠI DIỆN</h2>
        <div class="settings-avatar-row">
          <img id="avatar-preview" src="${localStorage.getItem(avatarKey) || '../img/mascot.jpg'}" alt="Ảnh đại diện" />
          <div><input type="file" id="avatar-file" accept="image/*" />
            <p class="settings-msg" id="avatar-msg"></p></div>
        </div>
        <div class="avatar-icons">
          ${['🐱', '🐶', '🦊', '🐼', '🐸', '🤖'].map((e) => `<button type="button" data-avatar-icon="${e}">${e}</button>`).join('')}
        </div>
        <button type="button" class="settings-secondary" id="avatar-default">DÙNG MÈO MẶC ĐỊNH</button>
      </article>
      <article class="settings-card" id="name">
        <p class="settings-kicker">// DISPLAY_NAME</p><h2>THAY ĐỔI TÊN HIỂN THỊ</h2>
        <form id="name-form"><label for="display-name">Tên mới</label>
          <input id="display-name" name="name" value="${esc(user.name)}" required maxlength="60" />
          <button type="submit" class="settings-primary">LƯU TÊN ↗</button>
          <p class="settings-msg" id="name-msg"></p></form>
      </article>
      <article class="settings-card" id="password">
        <p class="settings-kicker">// SECURITY</p><h2>THAY ĐỔI MẬT KHẨU</h2>
        <form id="password-form">
          <label for="current-password">Mật khẩu hiện tại</label><input id="current-password" name="current" type="password" required />
          <label for="new-password">Mật khẩu mới</label><input id="new-password" name="new" type="password" required />
          <label for="confirm-password">Xác nhận mật khẩu mới</label><input id="confirm-password" name="confirm" type="password" required />
          <button type="submit" class="settings-primary">LƯU MẬT KHẨU ↗</button>
          <p class="settings-msg" id="password-msg"></p>
        </form>
      </article>
      <article class="settings-card" id="github">
        <p class="settings-kicker">// GITHUB_LINK</p><h2>LIÊN KẾT GITHUB</h2>
        <form id="github-form"><label for="github-user">Username hoặc URL GitHub</label>
          <input id="github-user" name="github" value="${esc(user.github || '')}" placeholder="username hoặc https://github.com/username" />
          <button type="submit" class="settings-primary">LƯU LIÊN KẾT ↗</button>
          <button type="button" class="settings-secondary" id="github-unlink">HỦY LIÊN KẾT</button>
          <p class="settings-msg" id="github-msg"></p></form>
      </article>
    </section>`;

  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 160;
  const ctx = canvas.getContext('2d');
  const storeAvatar = (url) => {
    try {
      url ? localStorage.setItem(avatarKey, url) : localStorage.removeItem(avatarKey);
    } catch {
      return ($('#avatar-msg').textContent = 'Không lưu được ảnh: bộ nhớ trình duyệt đã đầy.');
    }
    const src = url || '../img/mascot.jpg';
    $('#avatar-preview').src = src;
    document.querySelectorAll('.student-avatar img, .pf-ava').forEach((img) => (img.src = src));
    $('#avatar-msg').textContent = '';
  };
  $('#avatar-file').onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const img = await createImageBitmap(file);
      const d = Math.min(img.width, img.height);
      ctx.clearRect(0, 0, 160, 160);
      ctx.drawImage(img, (img.width - d) / 2, (img.height - d) / 2, d, d, 0, 0, 160, 160);
      storeAvatar(canvas.toDataURL('image/png'));
    } catch {
      $('#avatar-msg').textContent = 'Không đọc được tệp này. Hãy chọn ảnh JPG hoặc PNG.';
    }
  };
  m.querySelectorAll('[data-avatar-icon]').forEach((button) => (button.onclick = () => {
    ctx.clearRect(0, 0, 160, 160);
    ctx.font = '120px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(button.dataset.avatarIcon, 80, 90);
    storeAvatar(canvas.toDataURL());
  }));
  $('#avatar-default').onclick = () => storeAvatar(null);
  $('#name-form').onsubmit = (e) => {
    e.preventDefault();
    const name = new FormData(e.target).get('name').trim();
    if (!name) return ($('#name-msg').textContent = 'Tên hiển thị không được để trống.');
    user.name = name;
    user.updatedAt = new Date().toISOString();
    save(db);
    updateMe(name);
    $('#name-msg').textContent = 'Đã lưu tên hiển thị.';
  };
  $('#password-form').onsubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    if (user.password === null) return ($('#password-msg').textContent = 'Tài khoản đăng nhập social chưa có mật khẩu cục bộ.');
    if (data.current !== user.password) return ($('#password-msg').textContent = 'Mật khẩu hiện tại không đúng.');
    if (!/^(?=.*\p{L})(?=.*\d)(?=.*[^\p{L}\d]).{8,}$/u.test(data.new))
      return ($('#password-msg').textContent = 'Mật khẩu mới cần 8 ký tự, có chữ, số và ký hiệu.');
    if (data.new !== data.confirm) return ($('#password-msg').textContent = 'Xác nhận mật khẩu không khớp.');
    user.password = data.new;
    user.updatedAt = new Date().toISOString();
    save(db);
    e.target.reset();
    $('#password-msg').textContent = 'Đã cập nhật mật khẩu.';
  };
  $('#github-form').onsubmit = (e) => {
    e.preventDefault();
    const value = new FormData(e.target).get('github');
    const username = githubUsername(value);
    if (!username) return ($('#github-msg').textContent = 'Username hoặc URL GitHub không hợp lệ.');
    user.github = username;
    save(db);
    $('#github-msg').textContent = 'Đã lưu liên kết GitHub.';
  };
  $('#github-unlink').onclick = () => {
    delete user.github;
    save(db);
    $('#github-user').value = '';
    $('#github-msg').textContent = 'Đã hủy liên kết GitHub.';
  };
  if (location.hash === '#github') $('#github').scrollIntoView({ behavior: 'smooth' });
});
