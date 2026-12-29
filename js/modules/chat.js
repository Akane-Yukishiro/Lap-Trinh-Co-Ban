// ========== JS: Trò chuyện ==========
page((db, m) => {
  const u = me();
  if (!u) return location.replace('login.html');
  const load = () => JSON.parse(localStorage.getItem('db'));
  const name = (d, id) => d.users.find((x) => x.id === id)?.name || 'Ẩn danh';
  let room = null; // null = kênh chung

  m.innerHTML = /* HTML */ `<div id="rooms" class="row"></div>
    ${u.role === 'teacher' ? '<form id="create" class="card row"><input name="n" placeholder="Tên lớp mới" required maxlength="60"><button>Tạo lớp</button></form>' : ''}
    ${u.role === 'student' ? '<div class="card"><input id="find" type="search" placeholder="Tìm giảng viên theo tên hoặc Gmail"><div id="found"></div></div>' : ''}
    <div class="card">
      <h2 id="title"></h2>
      <div id="log" class="chat-log"></div>
      <form id="send" class="row">
        <input name="t" placeholder="Nhập tin nhắn" required maxlength="500" /><button>
          Gửi
        </button>
      </form>
    </div>`;

  const mine = (d) =>
    d.classes.filter((c) => c.teacherId === u.id || c.studentIds.includes(u.id));
  const draw = () => {
    const d = load(),
      list = mine(d);
    if (!list.some((c) => c.id === room)) room = null;
    $('#rooms').innerHTML = [{ id: null, name: 'Kênh chung' }, ...list]
      .map(
        (c) =>
          /* HTML */ `<button data-room="${c.id ?? ''}" aria-pressed="${c.id === room}">
            ${esc(c.name)}
          </button>`,
      )
      .join('');
    const c = list.find((x) => x.id === room);
    $('#title').textContent = c
      ? `${c.name} (GV ${name(d, c.teacherId)}, ${c.studentIds.length} học sinh)`
      : 'Kênh chung';
    $('#log').innerHTML =
      d.messages
        .filter((x) => x.classId === room)
        .map((x) => /* HTML */ `<p><b>${esc(name(d, x.userId))}:</b> ${esc(x.text)}</p>`)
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
  m.insertAdjacentHTML(
    'afterbegin',
    Home.banner(
      'Trò chuyện <span>lớp học</span>',
      'Trao đổi ở kênh chung hoặc trong lớp của bạn.',
    ),
  );
});
