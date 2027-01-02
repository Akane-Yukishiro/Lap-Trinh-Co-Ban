// ========== JS: Avatar + linh vật mèo hướng dẫn ==========
(() => {
  const u = me();
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = '../css/buddy.css';
  document.head.appendChild(css);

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

  // Mỗi bước: [nút cần chỉ (CSS selector), lời hướng dẫn]
  const link = (page) => `a[href$="${page}.html"]`;
  const profile = ['.me-ava', 'Bấm ảnh đại diện để xem hồ sơ và đổi avatar.'];
  const STEPS = {
    student: [
      'Meowww~~~~ Chào bạn mới! Mình là mèo dẫn đường của CodeSkill.',
      '📚 "Danh sách bài tập": chọn một bài để bắt đầu.',
      '💻 "Sandbox": viết C++, chạy thử rồi nộp bài.',
      '✅ "Kết quả test": xem điểm và sửa lại nếu cần.',
      '⚔️ "Trắc nghiệm": trả lời đúng để đánh boss.',
      'Bấm trạng thái sinh viên trên menu để xem hồ sơ và cài đặt nhé!',
    ],
    other: [
      'Meowww~~~~ Chào bạn! Dùng menu phía trên để đến từng chức năng.',
      'Bấm trạng thái sinh viên trên menu để xem hồ sơ và cài đặt nhé!',
    ],
  };
  const steps = STEPS[u.role] || [profile];
  const asked = 'ask-tour-' + u.id; // đã hỏi người dùng này chưa
  const stepKey = 'tour-step'; // bước đang xem, giữ lại khi chuyển trang
  let target;

  // Bỏ hiệu ứng ở nút đang được chỉ
  function unmark() {
    target?.classList.remove('guide-target');
    target = null;
  }
  function end() {
    unmark();
    touring = false;
    sessionStorage.removeItem(stepKey);
    document.body.classList.remove('touring');
    bubble.hidden = true;
  }
  function tour(i = 0) {
    unmark();
    if (i >= steps.length) return end();
    touring = true;
    sessionStorage.setItem(stepKey, i);
    document.body.classList.add('touring'); // trang chat hiện lại menu
    const [selector, msg] = steps[i];
    // Chọn nút đang nhìn thấy được trên trang này
    target = [...document.querySelectorAll(selector)].find((el) => el.offsetParent);
    target?.classList.add('guide-target');
    // Bấm đúng nút được chỉ thì trang mới hiện luôn bước tiếp theo
    target?.addEventListener('click', () => touring && sessionStorage.setItem(stepKey, i + 1), { once: true });
    target?.scrollIntoView({ block: 'nearest' });
    jump();
    const last = i === steps.length - 1;
    say(msg, [[last ? 'Xong' : 'Tiếp', () => tour(i + 1)], ['Dừng', end]], 0);
  }

  // Hỏi trước khi hướng dẫn
  function ask() {
    touring = true;
    jump();
    say(
      'Meowww~~~~ Bạn có muốn mình hướng dẫn cách dùng không?',
      [
        ['Có', () => (localStorage.setItem(asked, '1'), tour())],
        ['Không', () => (localStorage.setItem(asked, '1'), end())],
      ],
      0,
    );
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
    ask();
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

  if (sessionStorage.getItem(stepKey) !== null) tour(Number(sessionStorage.getItem(stepKey)));
  else if (!localStorage.getItem(asked)) ask();
  else praise();
})();
