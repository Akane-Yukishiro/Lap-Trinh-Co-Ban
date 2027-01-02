// ========== JS: Lõi chung ==========
// Mô phỏng: đăng nhập và phân quyền ở frontend KHÔNG bảo mật thật.
// ===== TIỆN ÍCH: $ chọn phần tử, esc chống chèn HTML, me lấy người đang đăng nhập, save lưu dữ liệu =====
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const me = () => {
  const raw = sessionStorage.getItem('me') || localStorage.getItem('me');
  const value = raw ? JSON.parse(raw) : null;
  if (value?.role === 'GIÁO VIÊN') value.role = 'teacher';
  return value;
};
const save = (db) => localStorage.setItem('db', JSON.stringify(db));
// ===== DỮ LIỆU: đọc từ LocalStorage, lần đầu (hoặc bản cũ) thì nạp db.json =====
async function getDB() {
  let db = JSON.parse(localStorage.getItem('db'));
  if (db?.version !== 3) {
    const res = await fetch('../db.json');
    if (!res.ok) throw new Error('Không tải được db.json');
    const seed = await res.json();
    if (db?.version === 2) {
      // Giữ dữ liệu đang có (tài khoản, bài nộp), chỉ bổ sung bộ test mới
      const have = new Set(db.testCases.map((t) => t.id));
      db.testCases.push(...seed.testCases.filter((t) => !have.has(t.id)));
      db.version = seed.version;
    } else db = seed;
    save(db);
  }
  try {
    const fb = await fire();
    await fb.load(db);
    cloud = fb;
    if (me() && me().id !== fb.current()) {
      localStorage.removeItem('me');
      sessionStorage.removeItem('me');
      location.replace('login.html');
    }
    localStorage.setItem('db', JSON.stringify(db));
  } catch (e) {
    console.error('Firebase:', e);
  }
  return db;
}
// ===== MENU: danh sách [tên trang, nhãn] theo từng vai trò =====
const MENU = {
  guest: [
    ['visitor-problem-overview', 'Tổng quan bài tập'],
    ['visitor-problem-statements', 'Đề bài mẫu'],
    ['visitor-topic-feedback', 'Góp ý chủ đề'],
    ['login', 'Đăng nhập'],
  ],
  student: [
    ['student-code-editor', 'Sandbox'],
    ['student-problem-list', 'Danh sách bài tập'],
    ['student-test-result', 'Kết quả test'],
    ['student-dashboard', 'Bảng điều khiển SV'],
    ['student-code-explain', 'Giải thích code'],
    ['student-program-quiz', 'Trắc nghiệm'],
    ['chat', 'Trò chuyện'],
  ],
  teacher: [
    ['teacher-dashboard', 'Bảng điều khiển GV'],
    ['teacher-problem-manage', 'Quản lý bài tập'],
    ['teacher-test-case-build', 'Cấu hình bộ test'],
    ['teacher-grading', 'Chấm bài'],
    ['teacher-analysis', 'Phân tích năng lực'],
    ['teacher-classes', 'Quản lý lớp'],
    ['chat', 'Trò chuyện'],
  ],
  admin: [
    ['admin-dashboard', 'Bảng điều khiển QT'],
    ['admin-user-management', 'Quản lý người dùng'],
    ['admin-problem-config', 'Cấu hình hệ thống'],
  ],
};
const HOME = {
  student: 'student-dashboard',
  teacher: 'teacher-dashboard',
  admin: 'admin-dashboard',
};
// ===== KHUNG TRANG: kiểm tra quyền, vẽ header/menu, rồi gọi phần riêng của trang =====
async function page(render) {
  const u = me(),
    role = u ? u.role : 'guest';
  // Đã đăng nhập thì không ở lại trang đăng nhập / đăng ký
  if (HOME[role] && /\/(login|register)(\.html)?$/.test(location.pathname))
    return location.replace(HOME[role] + '.html');
  const need = location.pathname.split('/').pop().split('-')[0];
  if (['student', 'teacher', 'admin'].includes(need) && need !== role)
    return location.replace('403.html');
  const here = location.pathname.split('/').pop();
  document.body.classList.add('role-' + role);
  const icons = {
    'student-code-editor': '💻',
    'student-problem-list': '📚',
    'student-test-result': '✅',
    'student-dashboard': '🏠',
    'student-code-explain': '💡',
    'student-program-quiz': '⚔️',
    'teacher-dashboard': '🏠',
    'teacher-problem-manage': '📚',
    'teacher-test-case-build': '🧪',
    'teacher-grading': '📝',
    'teacher-analysis': '📈',
    'teacher-classes': '🏫',
    chat: '💬',
  };
  const links = MENU[role]
    .map(
      ([f, n]) =>
        /* HTML */ `<a
          class="btn${f === 'login' ? ' btn-primary' : ''}"
          href="${f}.html"
          ${here === f + '.html' ? ' aria-current="page"' : ''}
          >${icons[f] ? icons[f] + ' ' : ''}${n}</a
        >`,
    )
    .join('');
  const lectureLink = /* HTML */ `<a class="btn lecture-link"
      href="lectures.html"
      ${here === 'lectures.html' || here === 'lecture-detail.html' ? ' aria-current="page"' : ''}
      >Bài giảng</a>`;
  const navHtml = role === 'student'
    ? /* HTML */ `
      <a class="brand" href="index.html">
        <img src="images/beb896a8-8fbe-42c8-a03d-8a729b245c33.webp"
          alt="CODESkill C++ Logo" class="brand-logo-img" />
        <span class="brand-title">CODESkill C++</span>
      </a>
      <div class="menu">
        ${lectureLink}
        <a class="btn" href="student-problem-list.html"
          ${here === 'student-problem-list.html' ? ' aria-current="page"' : ''}
          >Danh sách bài tập</a
        >
        <a class="btn" href="student-dashboard.html"
          ${here === 'student-dashboard.html' ? ' aria-current="page"' : ''}
          >Bảng điều khiển sinh viên</a
        >
        <div class="dropdown other-dropdown">
          <button type="button" class="btn dropdown-toggle${['student-test-result.html', 'student-code-editor.html', 'student-code-explain.html', 'student-program-quiz.html', 'chat.html', 'achievements.html'].includes(here) ? ' is-active' : ''}"
            data-dropdown-toggle="other-menu" aria-expanded="false"
            ${['student-test-result.html', 'student-code-editor.html', 'student-code-explain.html', 'student-program-quiz.html', 'chat.html', 'achievements.html'].includes(here) ? ' aria-current="page"' : ''}
            >Khác ▾</button
          >
          <div id="other-menu" class="dropdown-menu" data-dropdown-menu hidden>
            <a href="student-test-result.html"
              ${here === 'student-test-result.html' ? ' aria-current="page"' : ''}
              >Điểm / Kết quả test</a
            >
            <a href="student-code-editor.html"
              ${here === 'student-code-editor.html' ? ' aria-current="page"' : ''}
              >Sandbox</a
            >
            <a href="student-code-explain.html"
              ${here === 'student-code-explain.html' ? ' aria-current="page"' : ''}
              >Giải thích code</a
            >
            <a href="student-program-quiz.html"
              ${here === 'student-program-quiz.html' ? ' aria-current="page"' : ''}
              >Trắc nghiệm</a
            >
            <a href="chat.html"
              ${here === 'chat.html' ? ' aria-current="page"' : ''}
              >Trò chuyện</a
            >
            <a href="achievements.html"
              ${here === 'achievements.html' ? ' aria-current="page"' : ''}
              >Thành tựu</a
            >
          </div>
        </div>
      </div>
      <div class="student-status dropdown">
        <button type="button" class="student-status-toggle"
          data-dropdown-toggle="student-status-menu" aria-expanded="false">
          <span class="student-avatar">
            <img src="${localStorage.getItem('avatar-' + u.id) || '../img/mascot.jpg'}"
              alt="Ảnh đại diện ${esc(u.name)}" />
          </span>
          <span class="student-status-copy">
            <strong>${esc(u.name)}</strong>
            <small>SINH VIÊN</small>
          </span>
          <span class="student-status-chevron">▾</span>
        </button>
        <div id="student-status-menu" class="dropdown-menu status-menu"
          data-dropdown-menu hidden>
          <a href="profile.html"
            ${here === 'profile.html' ? ' aria-current="page"' : ''}
            >Hồ sơ cá nhân</a
          >
          <a href="settings.html"
            ${here === 'settings.html' ? ' aria-current="page"' : ''}
            >Cài đặt</a
          >
          <button type="button" id="out" class="dropdown-item logout">Đăng xuất</button>
        </div>
      </div>`
    : role === 'guest'
      ? /* HTML */ `
      <a class="brand" href="index.html">
        <img src="images/beb896a8-8fbe-42c8-a03d-8a729b245c33.webp"
          alt="CODESkill C++ Logo" class="brand-logo-img" />
        <span class="brand-title">CODESkill C++</span>
      </a>
      <div class="menu guest-menu">
        <a class="btn btn-primary guest-login" href="login.html"
          ${here === 'login.html' ? ' aria-current="page"' : ''}
          >Đăng nhập</a
        >
        <a class="btn guest-register" href="register.html"
          ${here === 'register.html' ? ' aria-current="page"' : ''}
          >Đăng ký</a
        >
      </div>`
      : role === 'teacher'
        ? /* HTML */ `
      <a class="brand" href="index.html">
        <img src="images/beb896a8-8fbe-42c8-a03d-8a729b245c33.webp"
          alt="CODESkill C++ Logo" class="brand-logo-img" />
        <span class="brand-title">CODESkill C++</span>
      </a>`
        : /* HTML */ `
      <a class="brand" href="index.html">
        <img src="images/beb896a8-8fbe-42c8-a03d-8a729b245c33.webp"
          alt="CODESkill C++ Logo" class="brand-logo-img" />
        <span class="brand-title">CODESkill C++</span>
      </a>
      <div class="menu">
        ${links}${u ? '<button type="button" class="btn" id="out">Đăng xuất</button>' : ''}
      </div>`;
  $('nav').innerHTML = navHtml;
  if (role === 'teacher') {
    const dbNow = JSON.parse(localStorage.getItem('db') || 'null');
    const hasClass = dbNow?.classes?.some((c) => c.teacherId === u.id);
    const sidebar = document.createElement('aside');
    sidebar.className = 'teacher-sidebar';
    sidebar.innerHTML = /* HTML */ `
      <div class="teacher-profile">
        <img src="${localStorage.getItem('avatar-' + u.id) || '../img/mascot.jpg'}"
          alt="Ảnh đại diện ${esc(u.name)}" />
        <strong>${esc(u.name)}</strong>
        <small>GIÁO VIÊN</small>
      </div>
      <nav aria-label="Điều hướng giáo viên">
        <a href="teacher-dashboard.html"
          ${here === 'teacher-dashboard.html' ? ' aria-current="page"' : ''}
          >Bảng điều khiển GV</a>
        <a href="teacher-problem-manage.html"
          ${here === 'teacher-problem-manage.html' ? ' aria-current="page"' : ''}
          >Quản lý bài tập</a>
        <a href="teacher-test-case-build.html"
          ${here === 'teacher-test-case-build.html' ? ' aria-current="page"' : ''}
          >Cấu hình bộ test</a>
        <a href="teacher-grading.html"
          ${here === 'teacher-grading.html' ? ' aria-current="page"' : ''}
          >Chấm bài</a>
        <a href="teacher-analysis.html"
          ${here === 'teacher-analysis.html' ? ' aria-current="page"' : ''}
          >Phân tích năng lực</a>
        <a href="teacher-classes.html"
          ${here === 'teacher-classes.html' ? ' aria-current="page"' : ''}
          >Quản lý lớp</a>
        ${
          hasClass
            ? `<a href="chat.html"
                ${here === 'chat.html' ? ' aria-current="page"' : ''}
                >Trò chuyện</a>`
            : `<a class="teacher-chat-disabled" href="chat.html"
                aria-disabled="true" title="Cần tạo lớp học để sử dụng Trò chuyện"
                >Trò chuyện</a>`
        }
        <button type="button" id="out" class="teacher-logout">Đăng xuất</button>
      </nav>`;
    document.body.appendChild(sidebar);
  }
  if (u)
    $('#out').onclick = async () => {
      await fire().then((fb) => fb.logout()).catch(console.error);
      localStorage.removeItem('me');
      sessionStorage.removeItem('me');
      location.href = 'login.html';
    };
  if (role === 'student') {
    const sc = document.createElement('script');
    sc.src = '../js/streak.js';
    sc.onload = () => Streak(u.id);
    document.body.appendChild(sc);
  }
  if (u && role !== 'teacher') {
    const sc = document.createElement('script');
    sc.src = '../js/buddy.js';
    document.body.appendChild(sc);
  }
  const main = $('main');
  main.textContent = 'Đang tải…';
  try {
    await render(await getDB(), main);
  } catch (e) {
    main.innerHTML = /* HTML */ `<p class="bad">Lỗi: ${esc(e.message)}</p>`;
  }
}
