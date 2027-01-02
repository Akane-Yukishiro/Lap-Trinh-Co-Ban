// ========== JS: Trò chuyện: chat tổng, kênh lớp, tin nhắn riêng ==========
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
      (msgs[room] || [])
        .map((x) =>
          x.userId === u.id
            ? `<div class="bubble-row mine"><div><small>${esc(userInfo(d, x.userId).name)} · ${userInfo(d, x.userId).role}</small><p class="bubble">${esc(x.text)}</p></div></div>`
            : `<div class="bubble-row">${avatar(userInfo(d, x.userId).name)}
                <div><small>${esc(userInfo(d, x.userId).name)} · ${userInfo(d, x.userId).role}</small><p class="bubble">${esc(x.text)}</p></div>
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
