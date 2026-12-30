// ========== JS: Avatar + linh vật mèo hướng dẫn ==========
(() => {
  const u = me();
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = '../css/buddy.css';
  document.head.appendChild(css);

  // Avatar trên menu: bấm để mở toàn bộ hồ sơ
  const a = document.createElement('a');
  a.className = 'me-ava';
  a.href = 'profile.html';
  a.title = 'Mở hồ sơ của ' + u.name;
  a.innerHTML = `<img alt="Hồ sơ" src="${localStorage.getItem('avatar-' + u.id) || '../img/mascot.jpg'}">`;
  $('nav .menu')?.prepend(a);

  const box = document.createElement('div');
  box.className = 'buddy';
  box.innerHTML = `<div class="buddy-say" role="status" hidden><p></p><div></div></div>
    <button class="buddy-cat" aria-label="Mèo hướng dẫn"><img src="../img/mascot.jpg" alt=""></button>`;
  document.body.appendChild(box);
  const bubble = box.querySelector('.buddy-say'),
    text = bubble.querySelector('p'),
    actions = bubble.querySelector('div'),
    cat = box.querySelector('.buddy-cat');
  let timer,
    touring = false;

  function say(msg, buttons = [], ms = 4000) {
    clearTimeout(timer);
    text.textContent = msg;
    actions.replaceChildren(
      ...buttons.map(([label, fn]) => {
        const b = document.createElement('button');
        b.textContent = label;
        b.onclick = fn;
        return b;
      }),
    );
    bubble.hidden = false;
    if (ms) timer = setTimeout(() => (bubble.hidden = true), ms);
  }
  function jump() {
    cat.classList.remove('jump');
    void cat.offsetWidth; // chạy lại animation
    cat.classList.add('jump');
  }

  const STEPS = {
    student: [
      'Meowww~~~~ Chào bạn mới! Mình là mèo dẫn đường của CodeSkill.',
      '📚 "Danh sách bài tập": chọn một bài để bắt đầu.',
      '💻 "Sandbox": viết C++, chạy thử rồi nộp bài.',
      '✅ "Kết quả test": xem điểm và sửa lại nếu cần.',
      '⚔️ "Trắc nghiệm": trả lời đúng để đánh boss.',
      'Bấm ảnh đại diện trên menu để xem hồ sơ và đổi avatar nhé!',
    ],
    other: [
      'Meowww~~~~ Chào bạn! Dùng menu phía trên để đến từng chức năng.',
      'Bấm ảnh đại diện trên menu để xem hồ sơ và đổi avatar nhé!',
    ],
  };
  const seen = 'tour-' + u.id;
  function tour(i = 0) {
    const steps = STEPS[u.role] || STEPS.other;
    const end = () => {
      touring = false;
      localStorage.setItem(seen, '1');
      bubble.hidden = true;
    };
    if (i >= steps.length) return end();
    touring = true;
    jump();
    say(steps[i], [[i === steps.length - 1 ? 'Xong' : 'Tiếp', () => tour(i + 1)], ['Bỏ qua', end]], 0);
  }

  // Lời khen do achievements.js gửi (giữ lại được khi chuyển trang)
  function praise() {
    const msg = sessionStorage.getItem('buddySay');
    if (!msg || touring) return;
    sessionStorage.removeItem('buddySay');
    jump();
    say(msg, [], 6000);
  }
  addEventListener('buddy', praise);

  cat.onclick = () => {
    if (touring) return jump();
    jump();
    say('Meowww~~~~', [['Hướng dẫn lại', () => tour()]]);
  };
  cat.onmouseenter = () => {
    if (bubble.hidden) say('Meow? 🐾', [], 1500);
  };
  // Thỉnh thoảng kêu (45–90 giây), không chen ngang lời khác
  (function meow() {
    setTimeout(() => {
      if (bubble.hidden && !document.hidden) {
        jump();
        say('Meowww~~~~', [], 2500);
      }
      meow();
    }, 45000 + Math.random() * 45000);
  })();

  if (!localStorage.getItem(seen)) tour();
  else praise();
})();
