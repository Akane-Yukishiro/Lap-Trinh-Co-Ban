// ========== JS: Chi tiết bài giảng ==========
page((db, m) => {
  const id = Number(new URLSearchParams(location.search).get('id'));
  const lecture = LecturesData.find((x) => x.id === id);
  if (!lecture) {
    m.innerHTML = '<section class="lecture-empty"><h1>Không tìm thấy bài giảng.</h1><a href="lectures.html">← Danh sách bài giảng</a></section>';
    return;
  }
  const user = me();
  const key = 'lectures-completed-' + (user?.id || 'guest');
  const completed = JSON.parse(localStorage.getItem(key) || '[]');
  const done = new Set(completed);
  const prev = LecturesData.find((x) => x.id === id - 1);
  const next = LecturesData.find((x) => x.id === id + 1);
  const toggle = () => {
    done.has(id) ? done.delete(id) : done.add(id);
    localStorage.setItem(key, JSON.stringify([...done]));
    renderButton();
  };
  const renderButton = () => {
    const button = m.querySelector('#mark-lecture');
    if (!button) return;
    button.textContent = done.has(id) ? 'ĐÃ HỌC ✓' : 'ĐÁNH DẤU ĐÃ HỌC';
    button.setAttribute('aria-pressed', done.has(id) ? 'true' : 'false');
  };

  m.innerHTML = /* HTML */ `
    <article class="lecture-detail">
      <a class="lecture-back" href="lectures.html">← DANH SÁCH BÀI GIẢNG</a>
      <p class="lecture-kicker">// CHƯƠNG ${String(id).padStart(2, '0')}</p>
      <h1>${lecture.title}</h1>
      <p class="lecture-lead">${lecture.description}</p>
      <section class="lecture-theory">
        <h2>LÝ THUYẾT TÓM TẮT</h2>
        ${lecture.theory.map((x) => `<p>${x}</p>`).join('')}
      </section>
      <section class="lecture-code">
        <h2>CODE C++ MINH HỌA</h2>
        <pre><code>${lecture.code.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)}</code></pre>
      </section>
      <nav class="lecture-nav" aria-label="Điều hướng bài giảng">
        ${prev ? `<a href="lecture-detail.html?id=${prev.id}">← Bài trước</a>` : '<span></span>'}
        <button type="button" id="mark-lecture" class="lecture-primary">ĐÁNH DẤU ĐÃ HỌC</button>
        ${next ? `<a href="lecture-detail.html?id=${next.id}">Bài tiếp theo →</a>` : '<span></span>'}
      </nav>
      <a class="lecture-practice" href="student-problem-list.html">LÀM BÀI TẬP CHƯƠNG NÀY →</a>
    </article>`;
  m.querySelector('#mark-lecture').onclick = toggle;
  renderButton();
});
