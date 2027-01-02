// ========== JS: Khung chung của các trang quản trị ==========

// Nơi các module đăng ký hàm vẽ của từng mục
const adminViews = {};

// Một dòng cài đặt: tiêu đề, mô tả, phần bên phải; có href thì thành liên kết
const row = (title, sub, right = '', href = '') => {
  const tag = href ? 'a' : 'div';
  return `<${tag} class="item" ${href ? `href="${href}"` : ''}>
    <div>${esc(title)}<small>${esc(sub)}</small></div>${right}
  </${tag}>`;
};

// Một thẻ gồm tiêu đề, mô tả và các dòng
const panel = (title, sub, rows) =>
  `<section class="panel"><h3>${title}</h3><p>${sub}</p>${rows}</section>`;

// Vẽ thanh bên + vùng nội dung
function adminShell(m, title, content) {
  // Phiên đăng nhập không lưu email nên lấy từ dữ liệu người dùng
  const u = JSON.parse(localStorage.getItem('db')).users.find((x) => x.id === me().id);
  const here = location.pathname.split('/').pop();
  const links = [
    ['admin-dashboard', '🏠', 'Trang chính'],
    ['admin-user-management', '👤', 'Người dùng'],
    ['admin-problem-config', '⚙️', 'Cấu hình hệ thống'],
  ]
    .map(
      ([f, icon, name]) =>
        `<a href="${f}.html" ${here === f + '.html' ? 'aria-current="page"' : ''}>${icon} ${name}</a>`,
    )
    .join('');
  document.body.classList.add('admin');
  m.innerHTML = `
    <aside class="side">
      <div class="user">
        <img class="avatar" alt="" src="${localStorage.getItem('avatar-' + u.id) || '../img/mascot.jpg'}">
        <div><b>${esc(u.name)}</b><br>${esc(u.email)}</div>
      </div>
      <nav aria-label="Quản trị">${links}<button id="logout">🚪 Đăng xuất</button></nav>
    </aside>
    <div class="content-admin">
      <input class="search" type="search" placeholder="Tìm trong trang này" aria-label="Tìm kiếm">
      <h2>${title}</h2>
      ${content}
    </div>`;

  // Đăng xuất: dùng lại nút có sẵn trong header
  $('#logout').onclick = () => $('#out').click();

  // Lọc các dòng theo từ khoá
  $('.search').oninput = (e) => {
    const key = e.target.value.trim().toLowerCase();
    m.querySelectorAll('.item').forEach((el) => {
      el.hidden = !el.textContent.toLowerCase().includes(key);
    });
  };
}

// Chuyển mục tại chỗ: chỉ vẽ lại nội dung, không tải lại trang nên không bị chớp
function startAdmin() {
  page((db, m) => {
    const show = () => {
      const name = location.pathname.split('/').pop().replace('.html', '');
      adminViews[name](db, m);
      document.title = `${$('.content-admin h2').textContent} | CodeSkill C++`;
      window.scrollTo(0, 0);
    };

    // Bắt cú bấm vào liên kết admin (vẫn cho Ctrl+bấm mở tab mới)
    m.onclick = (e) => {
      const a = e.target.closest('a[href^="admin-"]');
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      history.pushState(null, '', a.getAttribute('href'));
      show();
    };
    window.onpopstate = show; // nút Quay lại / Tiến của trình duyệt
    show();
  });
}
