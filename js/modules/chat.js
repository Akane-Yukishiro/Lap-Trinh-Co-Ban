// ========== JS: Trò chuyện ==========
page((db, m) => {
  const u = me();
  if (!u) return location.replace('login.html');
  const load = () => JSON.parse(localStorage.getItem('db'));
  const userInfo = (d, id) => {
    const x = d.users.find((y) => y.id === id);
    return {
      name: x?.name || 'Người dùng',
      role: x?.role === 'teacher' ? 'Giáo viên' : 'Sinh viên',
    };
  };
  let room = null;

  // Khung 2 cột: danh sách đoạn chat bên trái, nội dung bên phải
  m.innerHTML = /* HTML */ `<div class="msg">
    <aside class="msg-side">
      <h2>Đoạn chat</h2>
      ${u.role === 'student' ? '<input id="find" type="search" placeholder="Tìm giảng viên theo tên, Gmail"><div id="found"></div>' : ''}
      <div id="rooms"></div>
    </aside>
    <section class="msg-main">
      <h3 id="title"></h3>
      <div id="members" class="chat-members"></div>
      <div id="log"></div>
      <form id="send">
        <input name="t" placeholder="Aa" aria-label="Tin nhắn" autocomplete="off" required maxlength="500" />
        <button aria-label="Gửi">➤</button>
      </form>
    </section>
  </div>`;

  // Ảnh đại diện là chữ cái đầu của tên
  const avatar = (text) => `<span class="ava">${esc(text.trim()[0] || '?')}</span>`;

  const mine = (d) =>
    d.classes.filter((c) => c.teacherId === u.id || c.studentIds.includes(u.id));
  const draw = () => {
    const d = load(),
      list = mine(d);
    if (!list.some((c) => c.id === room)) room = list[0]?.id ?? null;
    $('#rooms').innerHTML = list
      .map((c) => {
        const last = d.messages.filter((x) => x.classId === c.id).pop();
        return `<button data-room="${c.id ?? ''}" aria-pressed="${c.id === room}">
          ${avatar(c.name)}
          <span><b>${esc(c.name)}</b><small>${esc(last?.text || 'Chưa có tin nhắn')}</small></span>
        </button>`;
      })
      .join('');
    const c = list.find((x) => x.id === room);
    if (!c) {
      $('#title').textContent = '';
      $('#members').textContent = '';
      $('#log').innerHTML = u.role === 'teacher'
        ? `<div class="chat-empty"><h2>CHƯA CÓ LỚP HỌC</h2><p>Bạn chưa có lớp học nào. Hãy tạo lớp tại mục Quản lý lớp để mở khóa Trò chuyện.</p><a href="teacher-classes.html">QUẢN LÝ LỚP →</a></div>`
        : `<div class="chat-empty"><h2>CHƯA THAM GIA LỚP HỌC</h2><p>Bạn chưa tham gia lớp học nào. Hãy tìm giảng viên/lớp để tham gia.</p></div>`;
      $('#send').hidden = true;
      return;
    }
    $('#send').hidden = false;
    $('#title').textContent = c
      ? `${c.name} (GV ${userInfo(d, c.teacherId).name}, ${c.studentIds.length} học sinh)`
      : '';
    const memberIds = [c.teacherId, ...c.studentIds];
    $('#members').textContent = memberIds
      .map((id) => {
        const info = userInfo(d, id);
        return `${info.name} · ${info.role}`;
      })
      .join(' | ');
    $('#log').innerHTML =
      d.messages
        .filter((x) => x.classId === room)
        .map((x) =>
          x.userId === u.id
            ? `<div class="bubble-row mine"><div><small>${esc(userInfo(d, x.userId).name)} · ${userInfo(d, x.userId).role}</small><p class="bubble">${esc(x.text)}</p></div></div>`
            : `<div class="bubble-row">${avatar(userInfo(d, x.userId).name)}
                <div><small>${esc(userInfo(d, x.userId).name)} · ${userInfo(d, x.userId).role}</small><p class="bubble">${esc(x.text)}</p></div>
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
