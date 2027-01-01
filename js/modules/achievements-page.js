// ========== JS: Trang thành tựu ==========
page((db, m) => {
  const user = me();
  if (!user || user.role !== 'student') {
    m.innerHTML = /* HTML */ `
      <section class="achievement-empty">
        <p class="achievement-kicker">// AUTH_GATE</p>
        <h1>THÀNH TỰU</h1>
        <p>Đăng nhập bằng tài khoản sinh viên để xem thành tựu đã đạt.</p>
        <a class="achievement-action" href="login.html">ĐĂNG NHẬP ↗</a>
      </section>`;
    return;
  }

  const state = Ach.load();
  const got = Ach.LIST.filter((a) => state.got[a.id]);
  const locked = Ach.LIST.filter((a) => !state.got[a.id]);
  const pct = Math.round((got.length / Ach.LIST.length) * 100);
  const row = (a, unlocked) => /* HTML */ `
    <li class="achievement-row ${unlocked ? 'is-unlocked' : 'is-locked'}">
      <span class="achievement-icon">${unlocked ? a.icon : '🔒'}</span>
      <span class="achievement-copy">
        <strong>${a.name}</strong>
        <small>${a.how}</small>
      </span>
      <span class="achievement-status">${unlocked ? 'ĐÃ ĐẠT' : 'CHƯA ĐẠT'}</span>
    </li>`;

  m.innerHTML = /* HTML */ `
    <section class="achievement-head">
      <p class="achievement-kicker">// ACHIEVEMENT_LOG</p>
      <h1>THÀNH TỰU</h1>
      <div class="achievement-progress-copy">
        <strong>Đã đạt: ${got.length} / ${Ach.LIST.length} thành tựu</strong>
        <span>${pct}%</span>
      </div>
      <div class="achievement-progress" role="progressbar"
        aria-valuemin="0" aria-valuemax="${Ach.LIST.length}"
        aria-valuenow="${got.length}" aria-label="Tiến độ thành tựu">
        <i style="width:${pct}%"></i>
      </div>
    </section>
    ${
      got.length
        ? /* HTML */ `
          <section class="achievement-list-section">
            <div class="achievement-toolbar">
              <span>HIỂN THỊ ${got.length} THÀNH TỰU ĐÃ ĐẠT</span>
              <label class="achievement-toggle">
                <input type="checkbox" id="show-locked" />
                <span>Hiện cả thành tựu chưa đạt</span>
              </label>
            </div>
            <ul class="achievement-list">
              ${got.map((a) => row(a, true)).join('')}
              ${locked.map((a) => row(a, false)).join('')}
            </ul>
          </section>`
        : /* HTML */ `
          <section class="achievement-empty">
            <p>Chưa có thành tựu nào được đạt.</p>
            <a class="achievement-action" href="student-problem-list.html"
              >DANH SÁCH BÀI TẬP ↗</a
            >
          </section>`
    }`;

  const toggle = m.querySelector('#show-locked');
  if (toggle) {
    m.querySelectorAll('.is-locked').forEach((row) => (row.hidden = true));
    toggle.onchange = () =>
      m.querySelectorAll('.is-locked').forEach((row) => (row.hidden = !toggle.checked));
  }
});
