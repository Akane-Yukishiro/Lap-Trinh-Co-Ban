// ========== JS: Góp ý chủ đề ==========
page((db, m) => {
  m.replaceChildren($('#feedback-view').content.cloneNode(true));
  db.feedbacks ||= []; // góp ý được lưu riêng trong mục này
  const form = m.querySelector('form'),
    list = m.querySelector('ul'),
    custom = m.querySelector('.custom');
  const OTHER = 'Chủ đề khác';
  form.topic.innerHTML =
    '<option value="">-- Chọn --</option>' +
    [...db.topics.map((t) => t.name), OTHER]
      .map((n) => /* HTML */ `<option>${esc(n)}</option>`)
      .join('');
  form.topic.onchange = () => {
    custom.hidden = form.topic.value !== OTHER;
    form.custom.required = !custom.hidden;
  };

  const show = () => {
    m.querySelector('.count').textContent = db.feedbacks.length;
    list.innerHTML = db.feedbacks.length
      ? db.feedbacks
          .map(
            (f) =>
              /* HTML */ `<li>
                <b>${esc(f.topic)}</b>
                <p>${esc(f.text)}</p>
                <small
                  >${esc(f.name)} ·
                  ${new Date(f.createdAt).toLocaleString('vi-VN')}</small
                >
                <button type="button" data-id="${f.id}">Xoá</button>
              </li>`,
          )
          .join('')
      : '<li>Chưa có góp ý nào.</li>';
  };

  list.onclick = (e) => {
    const id = Number(e.target.dataset.id);
    if (!id) return;
    db.feedbacks = db.feedbacks.filter((f) => f.id !== id);
    save(db);
    show();
  };

  form.onsubmit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const topic = d.topic === OTHER ? d.custom.trim() : d.topic;
    const status = m.querySelector('[role=status]');
    if (!topic || !d.text.trim())
      return (status.textContent = 'Hãy nhập chủ đề và nội dung.');
    db.feedbacks.unshift({
      id: Date.now(),
      name: d.name.trim() || 'Ẩn danh',
      topic,
      text: d.text.trim(),
      createdAt: new Date().toISOString(),
    });
    save(db);
    show();
    form.reset();
    custom.hidden = true;
    form.custom.required = false;
    status.textContent = 'Đã gửi góp ý. Cảm ơn bạn!';
  };
  show();
});
