// ========== JS: Cấu hình hệ thống ==========
adminViews['admin-problem-config'] = (db, m) => {
  const list = (items) => items.map((x) => row(x.name, `Mã số ${x.id}`)).join('');
  adminShell(
    m,
    'Cấu hình hệ thống',
    panel('Ngôn ngữ', 'Ngôn ngữ lập trình', list(db.languages)) +
      panel('Chủ đề', 'Chủ đề bài tập', list(db.topics)),
  );
};
