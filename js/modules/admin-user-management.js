// ========== JS: Quản lý người dùng ==========
adminViews['admin-user-management'] = (db, m) => {
  const roles = { admin: 'Quản trị', teacher: 'Giáo viên', student: 'Sinh viên' };

  // Mỗi tài khoản một dòng, có công tắc khoá / mở (không tự khoá chính mình)
  const rows = db.users
    .map((u) =>
      row(
        u.name,
        `${u.email} · ${roles[u.role] || u.role}`,
        `<input type="checkbox" data-id="${u.id}" aria-label="Kích hoạt ${esc(u.name)}"
          ${u.active ? 'checked' : ''} ${u.id === me().id ? 'disabled' : ''}>`,
      ),
    )
    .join('');
  adminShell(m, 'Người dùng', panel('Tài khoản', 'Bật hoặc tắt để kích hoạt hay khoá', rows));

  // Lưu trạng thái khi gạt công tắc
  m.querySelectorAll('[data-id]').forEach((box) => {
    box.onchange = () => {
      const user = db.users.find((u) => u.id == box.dataset.id);
      user.active = box.checked;
      user.updatedAt = new Date().toISOString();
      save(db);
    };
  });
};
