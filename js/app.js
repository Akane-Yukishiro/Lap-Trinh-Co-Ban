// Mô phỏng: đăng nhập và phân quyền ở frontend KHÔNG bảo mật thật.
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const me = () => JSON.parse(localStorage.getItem('me'));
const fb = import('./firebase.js');
const save = async db => (await fb).save(db);
async function getDB() {
  const res = await fetch('../db.json');
  if (!res.ok) throw new Error('Không tải được db.json');
  return (await fb).load(await res.json());
}
const MENU = {"guest": [["visitor-problem-overview", "Tổng quan bài tập"], ["visitor-problem-statements", "Đề bài mẫu"], ["visitor-topic-feedback", "Góp ý chủ đề"], ["login", "Đăng nhập"], ["register", "Đăng ký"]], "student": [["student-code-editor", "Sandbox"], ["profile", "Đổi ngôn ngữ"], ["student-problem-list", "Danh sách bài tập"], ["student-test-result", "Kết quả test"], ["student-dashboard", "Bảng điều khiển SV"], ["student-code-explain", "Giải thích code"], ["student-program-quiz", "Trắc nghiệm"], ["chat", "Trò chuyện"]], "teacher": [["teacher-dashboard", "Bảng điều khiển GV"], ["teacher-problem-manage", "Quản lý bài tập"], ["teacher-test-case-build", "Cấu hình bộ test"], ["teacher-grading", "Chấm bài"], ["teacher-analysis", "Phân tích năng lực"], ["teacher-classes", "Quản lý lớp"], ["chat", "Trò chuyện"]], "admin": [["admin-dashboard", "Bảng điều khiển QT"], ["admin-user-management", "Quản lý người dùng"], ["admin-problem-config", "Cấu hình hệ thống"]]};
const HOME = { student: 'student-problem-list', teacher: 'teacher-grading', admin: 'admin-dashboard' };
function signIn(u) {
  localStorage.setItem('me', JSON.stringify({ id: u.id, name: u.name, role: u.role }));
  location.href = u.role === 'student' && !u.language ? 'profile.html' : HOME[u.role] + '.html';
}
// Rê chuột (hoặc giữ ngón tay, giữ phím Enter) vào icon mắt để xem mật khẩu
const EYE = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
function addEyes(root) {
  root.querySelectorAll('input[type=password]').forEach(input => {
    const box = document.createElement('span');
    box.className = 'pw';
    box.innerHTML = `<button type="button" class="eye" aria-label="Giữ Enter để xem mật khẩu">${EYE}</button>`;
    input.replaceWith(box);
    box.prepend(input);
    const eye = box.querySelector('button');
    const show = on => input.type = on ? 'text' : 'password';
    eye.onpointerenter = () => show(true);
    eye.onpointerleave = eye.onblur = eye.onkeyup = () => show(false);
    eye.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') show(true); };
  });
}
async function page(render) {
  const u = me(), role = u ? u.role : 'guest';
  const need = location.pathname.split('/').pop().split('-')[0];
  if (['student', 'teacher', 'admin'].includes(need) && need !== role) return location.replace('403.html');
  $('nav').innerHTML = MENU[role].map(([f, n]) => `<a href="${f}.html">${n}</a>`).join('') + (u ? '<button id="out">Đăng xuất</button>' : '');
  if (u) $('#out').onclick = async () => { await (await fb).logout(); localStorage.removeItem('me'); location.href = 'login.html'; };
  const main = $('main');
  main.textContent = 'Đang tải…';
  try { await render(await getDB(), main); addEyes(main); }
  catch (e) { main.innerHTML = `<p class="bad">Lỗi: ${esc(e.message)}</p>`; }
}
