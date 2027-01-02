// ========== JS: Trò chuyện: chat tổng, kênh lớp, tin nhắn riêng ==========
page((db, m) => {
  const u = me();
  if (!u) return location.replace('login.html');
  if (!cloud) {
    m.innerHTML = '<p class="bad">Chưa kết nối được máy chủ nên chưa dùng được trò chuyện. Hãy tải lại trang.</p>';
    return;
  }
  let room = 'g', // 'g' chat tổng, 'c:…' kênh lớp, 'd:…' nhắn riêng
    classes = [],
    dms = [],
    people = [];
  const msgs = {},
    listening = new Set();
  const roles = { student: 'Sinh viên', teacher: 'Giảng viên', admin: 'Quản trị' };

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
      <input id="find" type="search" placeholder="Tìm người để nhắn tin" aria-label="Tìm người để nhắn tin">
      <div id="found"></div>
      <div id="rooms"></div>
    </aside>
    <section class="msg-main">
      <h3 id="title"></h3>
      <div id="log"></div>
      <p id="error" class="bad" role="alert" style="margin: 0 12px" hidden></p>
      <form id="send">
        <input name="t" placeholder="Aa" aria-label="Tin nhắn" autocomplete="off" required maxlength="500" />
        <button aria-label="Gửi">➤</button>
      </form>
    </section>
  </div>`;

  // Kênh chung dùng chữ cái đầu làm ảnh
  const avatar = (text) => `<span class="ava">${esc(text.trim()[0] || '?')}</span>`;
  const label = (text) => `<small style="margin: 14px 8px 2px">${text}</small>`;
  const fail = (what) => (e) => {
    console.error(what, e);
    $('#error').textContent = `${what} (${e.code || e.message})`;
    $('#error').hidden = false;
  };
  const nameOf = (id) => (id === u.id ? u.name : people.find((p) => p.id === id)?.name || 'Ẩn danh');
  const peerOf = (key) => key.slice(2).split('_').find((id) => id !== u.id);
  const mine = () => classes.filter((c) => c.teacherId === u.id || c.studentIds.includes(u.id));

  const listen = (key) => {
    if (listening.has(key)) return;
    listening.add(key);
    const got = (list) => {
      msgs[key] = list;
      draw();
    };
    cloud.watchMessages(key, got, fail('Không tải được tin nhắn'));
  };
  const open = (key) => {
    room = key;
    if (key[0] === 'd') listen(key);
    $('#error').hidden = true;
    draw();
  };

  // Một dòng trong danh sách đoạn chat
  const item = (r) => {
    const last = r.last ?? msgs[r.key]?.at(-1)?.text;
    return `<button data-room="${esc(r.key)}" aria-pressed="${r.key === room}">
      ${r.peer ? userAva(r.peer) : avatar(r.title)}
      <span><b>${esc(r.title)}</b><small>${esc(last || 'Chưa có tin nhắn')}</small></span>
    </button>`;
  };

  const draw = () => {
    const list = mine();
    if (room[0] === 'c' && !list.some((c) => 'c:' + c.id === room)) room = 'g';
    const direct = dms.map((d) => ({ key: 'd:' + d.id, last: d.last }));
    // Cuộc trò chuyện vừa mở, chưa gửi tin nào
    if (room[0] === 'd' && !direct.some((r) => r.key === room)) direct.unshift({ key: room });

    $('#rooms').innerHTML =
      item({ key: 'g', title: 'Chat tổng' }) +
      label('Kênh lớp') +
      (list.map((c) => item({ key: 'c:' + c.id, title: c.name, peer: c.teacherId })).join('') ||
        label('Chưa có lớp')) +
      label('Tin nhắn riêng') +
      (direct.map((r) => item({ ...r, peer: peerOf(r.key), title: nameOf(peerOf(r.key)) })).join('') ||
        label('Tìm tên ở ô trên để nhắn'));

    const c = list.find((x) => 'c:' + x.id === room);
    $('#title').textContent = c
      ? `${c.name} (GV ${nameOf(c.teacherId)}, ${c.studentIds.length} học sinh)`
      : room[0] === 'd'
        ? nameOf(peerOf(room))
        : 'Chat tổng';
    $('#log').innerHTML =
      (msgs[room] || [])
        .map((x) =>
          x.userId === u.id
            ? `<div class="bubble-row mine"><p class="bubble">${esc(x.text)}</p></div>`
            : `<div class="bubble-row">${userAva(x.userId)}
                <div><small>${esc(x.userName)}</small><p class="bubble">${esc(x.text)}</p></div>
              </div>`,
        )
        .join('') || '<p>Chưa có tin nhắn.</p>';
    $('#log').scrollTop = 1e9;
    m.querySelectorAll('[data-room]').forEach((b) => (b.onclick = () => open(b.dataset.room)));
  };

  // Tìm người: nhắn riêng; sinh viên tìm giảng viên thì vào lớp được luôn
  const search = () => {
    const q = $('#find').value.trim().toLowerCase();
    const hits = q
      ? people
          .filter((p) => p.id !== u.id && p.active !== false)
          .filter((p) => (p.name + ' ' + (p.email || '')).toLowerCase().includes(q))
          .slice(0, 10)
      : [];
    const classRows = (t) =>
      classes
        .filter((c) => c.teacherId === t.id)
        .map(
          (c) =>
            /* HTML */ `<div class="row">
              <span>${esc(c.name)}</span
              >${c.studentIds.includes(u.id) ? '<small>Đã tham gia</small>' : /* HTML */ `<button data-join="${esc(c.id)}">Vào lớp</button>`}
            </div>`,
        )
        .join('');
    $('#found').innerHTML =
      hits
        .map(
          (p) =>
            /* HTML */ `<div class="row">
              <span><b>${esc(p.name)}</b> <small>${roles[p.role] || ''}</small></span>
              <button data-dm="${esc(p.id)}">Nhắn tin</button>
            </div>` + (u.role === 'student' && p.role === 'teacher' ? classRows(p) : ''),
        )
        .join('') || (q ? '<p>Không tìm thấy ai.</p>' : '');
    m.querySelectorAll('[data-dm]').forEach(
      (b) =>
        (b.onclick = () => {
          $('#find').value = '';
          search();
          open(cloud.dmRoom(b.dataset.dm));
        }),
    );
    m.querySelectorAll('[data-join]').forEach(
      (b) =>
        (b.onclick = () => {
          room = 'c:' + b.dataset.join;
          cloud.joinClass(b.dataset.join).catch(fail('Chưa vào được lớp'));
        }),
    );
  };

  $('#find').oninput = search;
  if ($('#create'))
    $('#create').onsubmit = (e) => {
      e.preventDefault();
      const n = e.target.elements.n.value.trim();
      if (n && u.role === 'teacher') {
        const made = cloud.createClass(n); // kênh lớp có ngay khi tạo lớp
        room = 'c:' + made.id;
        made.done.catch(fail('Chưa tạo được lớp'));
        e.target.reset();
      }
    };
  $('#send').onsubmit = (e) => {
    e.preventDefault();
    const input = e.target.elements.t,
      text = input.value.trim();
    if (!text) return;
    $('#error').hidden = true;
    input.value = '';
    cloud.sendMessage(room, text).catch((err) => {
      input.value ||= text;
      fail('Chưa gửi được')(err);
    });
  };

  draw();
  listen('g');
  cloud.watchClasses((list) => {
    classes = list.sort((a, b) => a.name.localeCompare(b.name, 'vi'));
    // Chỉ nghe tin của lớp máy chủ đã xác nhận, nếu không rules sẽ từ chối
    mine()
      .filter((c) => !c.pending)
      .forEach((c) => listen('c:' + c.id));
    search();
    draw();
  }, fail('Không tải được danh sách lớp'));
  cloud.watchDms((list) => {
    const time = (d) => d.updatedAt?.toMillis?.() ?? Date.now();
    dms = list.sort((a, b) => time(b) - time(a));
    draw();
  }, fail('Không tải được tin nhắn riêng'));
  cloud.watchPeople((list) => {
    people = list;
    search();
    draw();
  }, fail('Không tải được danh bạ'));
});
