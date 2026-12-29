// ========== JS: Bảng điều khiển quản trị ==========
adminViews['admin-dashboard'] = (db, m) => {
  const go = '<span>›</span>';
  adminShell(
    m,
    'Trang chính',
    panel(
      'Truy cập nhanh',
      'Các mục quản trị thường dùng',
      row('Người dùng', `${db.users.length} tài khoản`, go, 'admin-user-management.html') +
        row('Cấu hình hệ thống', 'Ngôn ngữ và chủ đề', go, 'admin-problem-config.html'),
    ) +
      panel(
        'Tổng quan',
        'Dữ liệu hiện có',
        row('Bài tập', `${db.problems.length} bài`) +
          row('Bộ test', `${db.testCases.length} test`) +
          row('Bài nộp', `${db.submissions.length} bài nộp`),
      ),
  );
};
