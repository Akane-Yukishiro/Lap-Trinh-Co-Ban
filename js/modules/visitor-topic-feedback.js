// Trang khách: đề xuất chủ đề còn thiếu (tạo và đọc)
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\s+/g, ' ').trim();

// Gửi email qua FormSubmit: chọn ngẫu nhiên 1 người phụ trách, CC những người còn lại
async function sendMail(devs, { title, reason, sender }) {
  const to = devs[Math.floor(Math.random() * devs.length)];
  const res = await fetch(`https://formsubmit.co/ajax/${to}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      _subject: `[CodeSkill] Góp ý: ${title} (phụ trách: ${to})`,
      _cc: devs.filter(d => d !== to).join(','),
      _template: 'table',
      'Chủ đề': title, 'Lý do': reason, 'Người gửi': sender || 'Ẩn danh'
    })
  });
  const data = await res.json();
  if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || 'Lỗi ' + res.status);
}

page((db, m) => {
  db.feedback ??= [];
  m.innerHTML = `<p>Bạn muốn học thêm chủ đề nào? Đề xuất mới ở trạng thái “Đang chờ” cho đến khi được duyệt.</p>
    <form class="card" novalidate style="display:grid;gap:4px">
      <label for="title">Tên chủ đề</label><input id="title" name="title" maxlength="60" placeholder="Ví dụ: Đệ quy">
      <label for="reason">Vì sao cần chủ đề này?</label><textarea id="reason" name="reason" rows="4" maxlength="300" style="font-family:inherit"></textarea>
      <small id="count">0/300</small>
      <label for="sender">Tên của bạn (không bắt buộc)</label><input id="sender" name="sender" maxlength="40">
      <input name="_honey" tabindex="-1" autocomplete="off" style="display:none">
      <p id="message" role="status"></p>
      <button>Gửi đề xuất</button>
    </form>
    <h2>Đề xuất đã gửi</h2><div id="list"></div>`;

  const form = m.querySelector('form');
  const show = (text, ok) => { $('#message').textContent = text; $('#message').className = ok ? '' : 'bad'; };
  // Dữ liệu người dùng nhập phải qua esc() trước khi đưa vào HTML (chống XSS)
  const draw = () => {
    $('#list').innerHTML = [...db.feedback].reverse().map(f => `<div class="card"><b>${esc(f.title)}</b> <small>(${esc(f.status)})</small>
      <p>${esc(f.reason)}</p><small>${esc(f.sender || 'Ẩn danh')} · ${new Date(f.createdAt).toLocaleDateString('vi-VN')}</small></div>`).join('')
      || '<p>Chưa có đề xuất nào. Hãy là người đầu tiên.</p>';
  };
  $('#reason').oninput = e => $('#count').textContent = `${e.target.value.length}/300`;
  form.onsubmit = async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (data._honey) return; // bot điền vào ô ẩn
    const title = data.title.trim(), reason = data.reason.trim(), sender = data.sender.trim();
    if (title.length < 2) return show('Tên chủ đề cần ít nhất 2 ký tự.');
    if (reason.length < 10) return show('Hãy viết lý do từ 10 ký tự trở lên.');
    const taken = [...db.topics.map(t => t.name), ...db.feedback.map(f => f.title)];
    if (taken.some(name => plain(name) === plain(title))) return show('Chủ đề này đã có hoặc đã được đề xuất.');
    const button = form.querySelector('button');
    button.disabled = true;
    show('Đang gửi…', true);
    try {
      const devs = db.users.filter(u => u.role === 'admin' && u.active).map(u => u.email);
      await sendMail(devs, { title, reason, sender });
    } catch (error) {
      return show('Chưa gửi được: ' + error.message);
    } finally {
      button.disabled = false;
    }
    const now = new Date().toISOString();
    db.feedback.push({ id: Date.now(), title, reason, sender, status: 'Đang chờ', createdAt: now, updatedAt: now });
    save(db);
    form.reset();
    $('#count').textContent = '0/300';
    draw();
    show('Đã gửi đề xuất. Cảm ơn bạn!', true);
  };
  draw();
});
