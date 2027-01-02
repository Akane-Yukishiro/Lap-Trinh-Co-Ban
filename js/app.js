// ========== JS: Lõi chung ==========
// Mô phỏng: đăng nhập và phân quyền ở frontend KHÔNG bảo mật thật.
// ===== TIỆN ÍCH: $ chọn phần tử, esc chống chèn HTML, me lấy người đang đăng nhập, save lưu dữ liệu =====
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const me = () => JSON.parse(sessionStorage.getItem('me') || localStorage.getItem('me'));
let cloud; // chỉ có sau khi tải dữ liệu Firebase thành công
const save = (db) => {
  localStorage.setItem('db', JSON.stringify(db));
  return cloud?.save(db).catch((e) => alert('Chưa lưu được lên máy chủ: ' + e.message));
};
const fire = () => import('./firebase.js');
// Trang chủ của từng vai trò
const HOME = { student: 'student-problem-list', teacher: 'teacher-dashboard', admin: 'admin-dashboard' };
function enter(u, keep = true) {
  localStorage.removeItem('me');
  sessionStorage.removeItem('me');
  (keep ? localStorage : sessionStorage).setItem('me', JSON.stringify({ id: u.id, name: u.name, role: u.role }));
  location.replace(HOME[u.role] + '.html'); // replace: nút Back không quay lại trang đăng nhập
}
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
  $('nav').innerHTML = /* HTML */ `<a class="brand" href="${HOME[role] ? HOME[role] + '.html' : 'index.html'}"
      ><span class="brand-logo">C</span>CodeSkill C++</a
    >
    <div class="menu">
      ${links}${u ? '<button class="btn" id="out">Đăng xuất</button>' : ''}
    </div>`;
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
  if (u) {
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
