// Mô phỏng: đăng nhập và phân quyền ở frontend KHÔNG bảo mật thật.
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const me = () => JSON.parse(sessionStorage.getItem('me') || localStorage.getItem('me'));
const save = db => localStorage.setItem('db', JSON.stringify(db));
async function getDB() {
  let db = JSON.parse(localStorage.getItem('db'));
  if (db?.version !== 2) {
    const res = await fetch('../db.json');
    if (!res.ok) throw new Error('Không tải được db.json');
    db = await res.json(); save(db);
  }
  return db;
}
const MENU = {"guest": [["visitor-problem-overview", "Tổng quan bài tập"], ["visitor-problem-statements", "Đề bài mẫu"], ["visitor-topic-feedback", "Góp ý chủ đề"], ["login", "Đăng nhập"]], "student": [["student-code-editor", "Sandbox"], ["student-problem-list", "Danh sách bài tập"], ["student-test-result", "Kết quả test"], ["student-dashboard", "Bảng điều khiển SV"], ["student-code-explain", "Giải thích code"], ["student-program-quiz", "Trắc nghiệm"], ["chat", "Trò chuyện"]], "teacher": [["teacher-dashboard", "Bảng điều khiển GV"], ["teacher-problem-manage", "Quản lý bài tập"], ["teacher-test-case-build", "Cấu hình bộ test"], ["teacher-grading", "Chấm bài"], ["teacher-analysis", "Phân tích năng lực"], ["teacher-classes", "Quản lý lớp"], ["chat", "Trò chuyện"]], "admin": [["admin-dashboard", "Bảng điều khiển QT"], ["admin-user-management", "Quản lý người dùng"], ["admin-problem-config", "Cấu hình hệ thống"]]};
async function page(render) {
  const u = me(), role = u ? u.role : 'guest';
  const need = location.pathname.split('/').pop().split('-')[0];
  if (['student', 'teacher', 'admin'].includes(need) && need !== role) return location.replace('403.html');
  const here = location.pathname.split('/').pop();
  const links = MENU[role].map(([f, n]) => `<a class="btn${f === 'login' ? ' btn-primary' : ''}" href="${f}.html"${here === f + '.html' ? ' aria-current="page"' : ''}>${n}</a>`).join('');
  $('nav').innerHTML = `<a class="brand" href="index.html"><span class="brand-logo">C</span>CodeSkill C++</a>
    <div class="menu">${links}${u ? '<button class="btn" id="out">Đăng xuất</button>' : ''}</div>`;
  if (u) $('#out').onclick = () => { localStorage.removeItem('me'); sessionStorage.removeItem('me'); location.href = 'login.html'; };
  const main = $('main');
  main.textContent = 'Đang tải…';
  try { await render(await getDB(), main); }
  catch (e) { main.innerHTML = `<p class="bad">Lỗi: ${esc(e.message)}</p>`; }
}
