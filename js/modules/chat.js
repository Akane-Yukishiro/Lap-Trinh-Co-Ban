// ========== JS: Trò chuyện ==========
page((db, m) => {
  const u = me();
  if (!u) return location.replace('login.html');
  const load = () => JSON.parse(localStorage.getItem('db'));
  const name = (d, id) => d.users.find((x) => x.id === id)?.name || 'Ẩn danh';
  let room = null; // null = kênh chung

  // Ảnh đại diện lấy từ hồ sơ (cùng khoá với trang Hồ sơ), chưa đổi thì là mèo mặc định
  const photo = (id) => localStorage.getItem('avatar-' + id) || '../img/mascot.jpg';
  const userAva = (id) => `<img class="ava" alt="" src="${photo(id)}">`;
  document.body.classList.add('chat-full');

  // Khung 2 cột: danh sách đoạn chat bên trái, nội dung bên phải
  m.innerHTML = /* HTML */ `<div class="msg">
    <aside class="msg-side">
      <div class="msg-head">
        <a class="me-ava" href="profile.html" title="Mở hồ sơ"><img alt="Hồ sơ" src="${photo(u.id)}"></a>
        <h2>Đoạn chat</h2>
        <a class="msg-exit" href="${u.role === 'teacher' ? 'teacher' : 'student'}-dashboard.html">✕ Thoát</a>
      </div>
      ${u.role === 'teacher' ? '<form id="create"><input name="n" placeholder="Tên lớp mới" required maxlength="60"><button>Tạo</button></form>' : ''}
      ${u.role === 'student' ? '<input id="find" type="search" placeholder="Tìm giảng viên theo tên, Gmail"><div id="found"></div>' : ''}
      <div id="rooms"></div>
    </aside>
    <section class="msg-main">
      <h3 id="title"></h3>
      <div id="log"></div>
      <form id="send">
        <input name="t" placeholder="Aa" aria-label="Tin nhắn" autocomplete="off" required maxlength="500" />
        <button aria-label="Gửi">➤</button>
      </form>
    </section>
  </div>`;

  // Kênh chung dùng chữ cái đầu làm ảnh
  const avatar = (text) => `<span class="ava">${esc(text.trim()[0] || '?')}</span>`;

  const mine = (d) =>
    d.classes.filter((c) => c.teacherId === u.id || c.studentIds.includes(u.id));
  const draw = () => {
    const d = load(),
      list = mine(d);
    if (!list.some((c) => c.id === room)) room = null;
    $('#rooms').innerHTML = [{ id: null, name: 'Kênh chung' }, ...list]
      .map((c) => {
        const last = d.messages.filter((x) => x.classId === c.id).pop();
        return `<button data-room="${c.id ?? ''}" aria-pressed="${c.id === room}">
          ${c.id ? userAva(c.teacherId) : avatar(c.name)}
          <span><b>${esc(c.name)}</b><small>${esc(last?.text || 'Chưa có tin nhắn')}</small></span>
        </button>`;
      })
      .join('');
    const c = list.find((x) => x.id === room);
    $('#title').textContent = c
      ? `${c.name} (GV ${name(d, c.teacherId)}, ${c.studentIds.length} học sinh)`
      : 'Kênh chung';
    $('#log').innerHTML =
      d.messages
        .filter((x) => x.classId === room)
        .map((x) =>
          x.userId === u.id
            ? `<div class="bubble-row mine"><p class="bubble">${esc(x.text)}</p></div>`
            : `<div class="bubble-row">${userAva(x.userId)}
                <div><small>${esc(name(d, x.userId))}</small><p class="bubble">${esc(x.text)}</p></div>
              </div>`,
        )
        .join('') || '<p>Chưa có tin nhắn.</p>';
    $('#log').scrollTop = 1e9;
    m.querySelectorAll('[data-room]').forEach(
      (b) =>
        (b.onclick = () => {
          room = b.dataset.room ? Number(b.dataset.room) : null;
          draw();
        }),
    );
  };

  const search = () => {
    const d = load(),
      q = $('#find').value.trim().toLowerCase();
    const teachers = q
      ? d.users.filter(
          (t) =>
            t.role === 'teacher' &&
            t.active &&
            (t.name + ' ' + t.email).toLowerCase().includes(q),
        )
      : [];
    $('#found').innerHTML =
      teachers
        .map(
          (t) =>
            /* HTML */ `<p><b>${esc(t.name)}</b> (${esc(t.email)})</p>` +
            (d.classes
              .filter((c) => c.teacherId === t.id)
              .map(
                (c) =>
                  /* HTML */ `<div class="row">
                    <span>${esc(c.name)}</span
                    >${c.studentIds.includes(u.id) ? '<small>Đã tham gia</small>' : /* HTML */ `<button data-join="${c.id}">Vào lớp</button>`}
                  </div>`,
              )
              .join('') || '<small>Chưa có lớp.</small>'),
        )
        .join('') || (q ? '<p>Không tìm thấy giảng viên.</p>' : '');
    m.querySelectorAll('[data-join]').forEach(
      (b) =>
        (b.onclick = () => {
          const d2 = load(),
            c = d2.classes.find((x) => x.id == b.dataset.join);
          if (!c.studentIds.includes(u.id)) c.studentIds.push(u.id);
          save(d2);
          room = c.id;
          search();
          draw();
        }),
    );
  };

  const add = (key, item) => {
    const d = load(),
      now = new Date().toISOString(),
      id = Date.now();
    d[key].push({ id, ...item, createdAt: now, updatedAt: now });
    save(d);
    return id;
  };
  if ($('#find')) $('#find').oninput = search;
  if ($('#create'))
    $('#create').onsubmit = (e) => {
      e.preventDefault();
      const n = e.target.elements.n.value.trim();
      if (n && u.role === 'teacher') {
        room = add('classes', { name: n, teacherId: u.id, studentIds: [] });
        e.target.reset();
        draw();
      }
    };
  $('#send').onsubmit = (e) => {
    e.preventDefault();
    const text = e.target.elements.t.value.trim();
    if (text) {
      add('messages', { classId: room, userId: u.id, text });
      e.target.reset();
      draw();
    }
  };
  addEventListener('storage', draw);
  draw();
});
