// ========== JS: Trang chủ ==========
page((db, m) => {
  const user = me();
  if (user?.role === 'teacher') {
    location.replace('teacher-dashboard.html');
    return;
  }
  if (user?.role === 'admin') {
    location.replace('admin-dashboard.html');
    return;
  }
  const student = user?.role === 'student';
  const description = student
    ? 'Chào mừng trở lại! Chọn giáo trình để học lý thuyết hoặc vào danh sách bài tập để thực hành ngay.'
    : user
      ? 'Chào mừng trở lại! Hãy tiếp tục sử dụng hệ thống CodeSkill C++.'
      : 'Lộ trình luyện C++ gồm 12 chủ đề với 24 bài tập, đi từ chương trình đầu tiên đến lập trình hướng đối tượng và vector. Đăng ký miễn phí để lưu tiến độ học tập và bắt đầu làm bài.';
  const actions = student
    ? /* HTML */ `<a class="index-primary" href="lectures.html">Vào bài giảng →</a>
        <a class="index-secondary" href="student-problem-list.html">Danh sách bài tập</a>`
    : user
      ? ''
      : /* HTML */ `<a class="index-primary" href="register.html">Đăng ký ngay →</a>
        <a class="index-login" href="login.html">Đăng nhập</a>`;
  const art = /* HTML */ `
    <svg class="index-computer" viewBox="0 0 620 470" role="img" aria-label="Máy tính retro C++">
      <defs>
        <linearGradient id="screen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="var(--surface-2)" />
          <stop offset="1" stop-color="var(--surface)" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="var(--accent)" stroke-width="3">
        <path d="M82 60h390l52 52v250H82z" />
        <path d="M82 60l52 52h390M134 112v250" />
        <path d="M154 132h300v176H154z" />
        <path d="M178 158h190M178 184h250M178 210h120M178 236h218M178 262h155" />
        <path d="M225 362h155l38 48H187z" />
        <path d="M170 410h270" />
        <path d="M205 78h210" />
      </g>
      <g fill="var(--accent)">
        <rect x="178" y="158" width="14" height="14" />
        <rect x="178" y="184" width="14" height="14" />
        <rect x="178" y="210" width="14" height="14" />
        <rect x="178" y="236" width="14" height="14" />
        <rect x="178" y="262" width="14" height="14" />
      </g>
      <g fill="var(--surface-2)" stroke="var(--border)" stroke-width="2">
        <rect x="118" y="440" width="365" height="18" />
        <rect x="150" y="458" width="302" height="10" />
      </g>
      <g fill="var(--accent)">
        <circle cx="485" cy="86" r="7" />
        <circle cx="506" cy="86" r="7" />
        <circle cx="527" cy="86" r="7" />
      </g>
      <text x="204" y="335" fill="var(--accent)" font-family="var(--font-mono)" font-size="22">C++ / READY</text>
      <text x="204" y="374" fill="var(--text-secondary)" font-family="var(--font-mono)" font-size="13">// LEARN • BUILD • RUN</text>
    </svg>`;

  m.innerHTML = /* HTML */ `
    <section class="index-hero">
      <div class="index-copy">
        <p class="index-kicker">// CODESKILL C++</p>
        <h1><span class="index-title-white">CHINH PHỤC</span><span class="index-title-accent">C++ MỖI NGÀY</span></h1>
        <p class="index-description">${description}</p>
        <div class="index-actions">${actions}</div>
      </div>
      <div class="index-art">${art}</div>
    </section>`;
});
