// ========== JS: Tổng quan bài tập ==========
page((db, m) => {
  const view = $('#overview-view').content.cloneNode(true);
  if (me()) {
    view.querySelector('.auth-prompt').textContent =
      'Chọn một chủ đề bên dưới để tiếp tục luyện tập.';
  }
  m.replaceChildren(view);
});
