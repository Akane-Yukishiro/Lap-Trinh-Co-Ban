// ========== JS: Danh sách bài giảng ==========
page((db, m) => {
  const user = me();
  const key = 'lectures-completed-' + (user?.id || 'guest');
  const completed = JSON.parse(localStorage.getItem(key) || '[]');
  const done = new Set(completed);
  const learned = LecturesData.filter((x) => done.has(x.id)).length;
  const pct = Math.round((learned / LecturesData.length) * 100);

  m.innerHTML = /* HTML */ `
    <section class="lecture-head">
      <p class="lecture-kicker">// C++_LECTURE_INDEX</p>
      <h1>BÀI GIẢNG C++</h1>
      <div class="lecture-progress-copy">
        <strong>Đã học: ${learned} / ${LecturesData.length} bài giảng</strong>
        <span>${pct}%</span>
      </div>
      <div class="lecture-progress" role="progressbar" aria-valuemin="0"
        aria-valuemax="${LecturesData.length}" aria-valuenow="${learned}">
        <i style="width:${pct}%"></i>
      </div>
      <div class="lecture-filter" aria-label="Lọc trạng thái bài giảng">
        <button type="button" data-filter="all" aria-pressed="true">Tất cả</button>
        <button type="button" data-filter="done" aria-pressed="false">Đã học</button>
        <button type="button" data-filter="todo" aria-pressed="false">Chưa học</button>
      </div>
    </section>
    <div class="lecture-grid"></div>`;

  const grid = m.querySelector('.lecture-grid');
  const draw = (filter) => {
    grid.innerHTML = LecturesData.filter((x) =>
      filter === 'done' ? done.has(x.id) :
      filter === 'todo' ? !done.has(x.id) : true,
    ).map((x) => /* HTML */ `
      <a class="lecture-card" href="lecture-detail.html?id=${x.id}">
        <span class="lecture-number">${String(x.id).padStart(2, '0')}</span>
        <span class="lecture-copy">
          <strong>${x.title}</strong>
          <small>${x.description}</small>
        </span>
        <span class="lecture-badge ${done.has(x.id) ? 'is-done' : ''}">
          ${done.has(x.id) ? 'ĐÃ HỌC' : 'CHƯA HỌC'}
        </span>
      </a>`).join('') || '<p class="lecture-empty">Không có bài giảng phù hợp.</p>';
  };
  m.querySelectorAll('[data-filter]').forEach((button) => {
    button.onclick = () => {
      m.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
      button.setAttribute('aria-pressed', 'true');
      draw(button.dataset.filter);
    };
  });
  draw('all');
});
