// Trang khách: tổng quan thư viện bài tập (chỉ đọc)
// Bỏ dấu để gõ "mang" vẫn tìm được "Mảng"
const plain = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

page((db, m) => {
  const problems = db.problems.filter(p => !p.archived);
  const target = id => me()?.role === 'student' ? `student-code-editor.html?id=${id}` : 'login.html';
  const count = level => problems.filter(p => p.difficulty === level).length;
  const stats = [['Bài tập', problems.length], ['Chủ đề', db.topics.length], ['Dễ', count('Dễ')], ['Trung bình', count('Trung bình')]];

  m.innerHTML = `<p>Chọn một bài để luyện. Khách cần đăng nhập trước khi làm bài.</p>
    <dl class="stats">${stats.map(([name, value]) => `<div><dt>${name}</dt><dd>${value}</dd></div>`).join('')}</dl>
    <div class="toolbar"><input id="search" type="search" placeholder="Tìm bài, ví dụ: mang" aria-label="Tìm bài">
    <select id="level" aria-label="Độ khó"><option value="">Mọi độ khó</option><option>Dễ</option><option>Trung bình</option></select></div>
    <p id="status" aria-live="polite"></p><div id="topics" class="topics"></div>`;

  const draw = () => {
    const word = plain($('#search').value.trim()), level = $('#level').value;
    let total = 0;
    $('#topics').innerHTML = db.topics.map(t => {
      const items = problems.filter(p => p.topicId === t.id && (!level || p.difficulty === level)
        && plain(`${p.title} ${p.statement} ${t.name}`).includes(word));
      total += items.length;
      if (!items.length) return '';
      return `<section class="topic"><span class="no">${String(t.id).padStart(2, '0')}</span><h2>${esc(t.name)}</h2><ul>${items.map(p =>
        `<li><a href="${target(p.id)}">${esc(p.title)}</a><span class="tag ${p.difficulty === 'Dễ' ? 'easy' : 'mid'}">${esc(p.difficulty)}</span></li>`).join('')}</ul></section>`;
    }).join('');
    $('#status').textContent = total ? `Đang hiện ${total} bài` : 'Không tìm thấy bài phù hợp. Thử từ khóa khác.';
  };
  $('#search').oninput = draw;
  $('#level').onchange = draw;
  draw();
});
