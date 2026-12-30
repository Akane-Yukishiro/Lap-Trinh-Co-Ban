// ========== JS: Hồ sơ ==========
page((db, m) => {
  const s = me();
  if (!s) return location.replace('login.html');
  const u = db.users.find((x) => x.id === s.id) || s;
  const key = 'avatar-' + s.id;
  const ach = Ach.load();
  const subs = (db.submissions || []).filter((x) => x.userId === s.id);
  const best = subs.length ? Math.max(...subs.map((x) => x.score)) + '/10' : 'chưa có';
  const role = { student: 'Sinh viên', teacher: 'Giảng viên', admin: 'Quản trị' }[s.role];

  m.innerHTML = `<section class="card pf-head">
      <img class="pf-ava" alt="Ảnh đại diện" src="${localStorage.getItem(key) || '../img/mascot.jpg'}">
      <div><h2>${esc(u.name)}</h2><p>${role}<br>${esc(u.email || '')}
      ${u.createdAt ? '<br>Tham gia ' + new Date(u.createdAt).toLocaleDateString('vi-VN') : ''}</p></div>
    </section>
    <section class="card pf-pick"><h3>Đổi avatar</h3>
      <input type="file" accept="image/*" aria-label="Tải ảnh lên"><br>
      ${['🐱', '🐶', '🦊', '🐼', '🐸', '🤖'].map((e) => `<button data-e="${e}">${e}</button>`).join('')}
      <button id="reset">Dùng mèo mặc định</button><p class="bad" id="err"></p>
    </section>
    ${s.role === 'student' ? `<section class="card"><h3>Học tập</h3>
      <p>Số lần nộp: ${subs.length}. Điểm cao nhất: ${best}. Boss đã thắng: ${ach.won.length}/12.</p></section>
    <section class="card"><h3>Thành tựu (${Object.keys(ach.got).length}/${Ach.LIST.length})</h3>
      ${Ach.LIST.map((a) => `<p style="opacity:${ach.got[a.id] ? 1 : 0.4}">${a.icon} <b>${a.name}</b>: ${a.how}</p>`).join('')}
    </section>` : ''}`;

  // Vẽ ảnh về khung vuông 160px để không đầy LocalStorage
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 160;
  const c = canvas.getContext('2d');
  function store(url) {
    try {
      url ? localStorage.setItem(key, url) : localStorage.removeItem(key);
    } catch {
      return ($('#err').textContent = 'Không lưu được ảnh: bộ nhớ trình duyệt đã đầy.');
    }
    document.querySelectorAll('.pf-ava, .me-ava img').forEach((i) => (i.src = url || '../img/mascot.jpg'));
    $('#err').textContent = '';
  }
  m.querySelector('input').onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      const img = await createImageBitmap(f);
      const d = Math.min(img.width, img.height);
      c.clearRect(0, 0, 160, 160);
      c.drawImage(img, (img.width - d) / 2, (img.height - d) / 2, d, d, 0, 0, 160, 160);
      store(canvas.toDataURL('image/png'));
    } catch {
      $('#err').textContent = 'Không đọc được tệp này. Hãy chọn ảnh JPG hoặc PNG.';
    }
  };
  m.querySelectorAll('[data-e]').forEach((b) => (b.onclick = () => {
    c.clearRect(0, 0, 160, 160);
    c.font = '120px sans-serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(b.dataset.e, 80, 90);
    store(canvas.toDataURL());
  }));
  $('#reset').onclick = () => store(null);
});
