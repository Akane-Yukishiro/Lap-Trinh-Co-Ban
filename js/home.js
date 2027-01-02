// ========== JS: Trang chủ ==========
// Khối giao diện dùng chung cho trang chủ sinh viên và giáo viên
const Home = {
  hero: (kicker, title, text, action, hint, tiles) =>
    /* HTML */ `<section class="hero">
      <p class="kicker">${kicker}</p>
      <h1>${title}</h1>
      <p>${text}</p>
      <form class="find" action="${action}">
        <input
          type="search"
          name="q"
          placeholder="${hint}"
          aria-label="${hint}"
        /><button>🔍 Tìm kiếm</button>
      </form>
      ${
        tiles.length
          ? /* HTML */ `<div class="shortcuts">
              ${tiles.map(([href, icon, name]) => /* HTML */ `<a href="${href}.html"><em>${icon}</em>${name}</a>`).join('')}
            </div>`
          : ''
      }
    </section>`,
  section: (title, note, body, href, more) =>
    /* HTML */ `<section class="block">
      <h2>${title}</h2>
      <p>${note}</p>
      ${body}${href ? /* HTML */ `<a class="more" href="${href}.html">${more}</a>` : ''}
    </section>`,
  card: (href, icon, chip, title, text, foot) =>
    /* HTML */ `<a class="pcard" href="${href}"
      ><span class="cover">${icon}<i>${esc(chip)}</i></span
      ><b>${esc(title)}</b>
      <p>${esc(text)}</p>
      <small>${esc(foot)}</small></a
    >`,
  stats: (items) =>
    /* HTML */ `<section class="numbers">
      <h2>Những con số ấn tượng</h2>
      <div>
        ${items.map(([icon, n, label]) => /* HTML */ `<article><em>${icon}</em><b>${n}</b>${label}</article>`).join('')}
      </div>
    </section>`,
};
// Banner đầu trang kèm lối tắt theo vai trò
Home.banner = (title, text) =>
  Home.head(
    title,
    text,
    me().role === 'teacher'
      ? [
          ['teacher-dashboard', '🏠', 'Tổng quan'],
          ['teacher-problem-manage', '📚', 'Bài tập'],
          ['teacher-classes', '🏫', 'Lớp học'],
          ['teacher-analysis', '📈', 'Phân tích'],
          ['chat', '💬', 'Trò chuyện'],
        ]
      : [
          ['student-dashboard', '🏠', 'Tổng quan'],
          ['student-problem-list', '📚', 'Bài tập'],
          ['student-code-editor', '💻', 'Sandbox'],
          ['chat', '💬', 'Lớp học'],
        ],
  );
Home.head = (title, text, tiles) =>
  /* HTML */ `<section class="hero">
    <h1>${title}</h1>
    <p>${text}</p>
    <div class="shortcuts">
      ${tiles.map(([href, icon, name]) => /* HTML */ `<a href="${href}.html"><em>${icon}</em>${name}</a>`).join('')}
    </div>
  </section>`;
