// ========== JS: Thành tích ==========
// Thành tựu kiểu Minecraft (lưu trong trình duyệt, riêng từng tài khoản)
const Ach = (() => {
  const LIST = [
    ['code1', '⌨️', 'Dòng code đầu tiên', 'Nộp bài code đầu tiên'],
    ['quiz1', '⚔️', 'Tân binh diệt boss', 'Thắng bài trắc nghiệm đầu tiên'],
    ['s10', '💎', 'Hack????', 'Đạt 10/10'],
    ['s9', '👑', 'Bạn là nhất', 'Đạt 9/10'],
    ['s8', '🔥', 'Suýt thì đỉnh', 'Đạt 8/10'],
    ['mid', '🧗', 'Nửa đường rồi đó', 'Bài code đạt 5–7/10'],
    ['zero', '🥚', 'Khởi đầu huyền thoại', 'Bài code được 0/10'],
    ['close', '❤️', 'Thoát chết trong gang tấc', 'Thắng boss khi còn 1 HP'],
    ['again', '🔁', 'Không bỏ cuộc', 'Thắng chủ đề từng thua'],
    ['night', '🦉', 'Cú đêm', 'Hoàn thành bài lúc 0–5 giờ'],
    ['code3', '☕', 'Máy chạy bằng cà phê', 'Đạt 10/10 ở 3 bài code'],
    ['boss3', '🏹', 'Thợ săn boss', 'Thắng 3 chủ đề'],
    ['boss12', '🐉', 'Chúa tể C++', 'Thắng cả 12 chủ đề'],
    ['goodjob', '🌟', 'Good job', 'Được giảng viên chấm 10 điểm bài code'],
    ['wow', '🏆', 'WOWWWWW', 'Đạt 10/10 bài code ở cả 12 chủ đề'],
  ].map(([id, icon, name, how]) => ({ id, icon, name, how }));
  const key = () => 'ach-' + me().id;
  const load = () =>
    Object.assign(
      { got: {}, won: [], lost: [], code10: [], quiz: [] },
      JSON.parse(localStorage.getItem(key()) || '{}'),
    );
  const store = (s) => localStorage.setItem(key(), JSON.stringify(s));
  const queue = () => JSON.parse(sessionStorage.getItem('achQueue') || '[]');
  const push = (items) =>
    sessionStorage.setItem('achQueue', JSON.stringify([...queue(), ...items]));

  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = '../css/achievements.css';
  document.head.appendChild(style);

  let showing = false;
  function flush() {
    if (showing) return;
    const [next, ...rest] = queue();
    if (!next) return;
    const a = LIST.find((x) => x.id === next.id);
    sessionStorage.setItem('achQueue', JSON.stringify(rest));
    showing = true;
    if (a.id === 'wow') return celebrate(a);
    const el = document.createElement('div');
    el.className = 'mc-toast';
    el.setAttribute('role', 'status');
    el.innerHTML = /* HTML */ `<span class="mc-icon">${a.icon}</span
      ><span
        ><b>${next.again ? 'Lại đạt thành tựu!' : 'Đã đạt được thành tựu!'}</b
        ><strong>${a.name}</strong><small>${a.how}</small></span
      >`;
    document.body.appendChild(el);
    setTimeout(() => {
      el.remove();
      showing = false;
      flush();
    }, 4200);
  }

  // Màn ăn mừng toàn màn hình, đóng khi người dùng bấm nút
  function celebrate(a) {
    const el = document.createElement('dialog');
    el.className = 'wow';
    const confetti = Array.from(
      { length: 60 },
      (_, i) =>
        /* HTML */ `<i
          style="left:${Math.random() * 100}%;background:hsl(${(i * 47) % 360} 90% 60%);animation-delay:${Math.random() * 2}s"
        ></i>`,
    ).join('');
    el.innerHTML = /* HTML */ `<div class="confetti" aria-hidden="true">${confetti}</div>
      <p class="wow-icon">${a.icon}</p>
      <h2>WOWWWWW!</h2>
      <p>Bạn đã chinh phục code của cả 12 chủ đề.</p>
      <button autofocus>Tuyệt vời</button>`;
    el.querySelector('button').onclick = () => el.close();
    el.onclose = () => {
      el.remove();
      showing = false;
      flush();
    };
    document.body.appendChild(el);
    el.showModal();
  }

  // Số chủ đề đã có ít nhất một bài code đạt 10/10
  function topicsDone(ids) {
    const problems = JSON.parse(localStorage.getItem('db') || '{}').problems || [];
    return new Set(
      ids.map((id) => problems.find((p) => p.id === id)?.topicId).filter(Boolean),
    ).size;
  }

  // Mở khóa các id; repeat = thành tựu vẫn hiện lại nếu đã có
  function unlock(s, ids, repeat) {
    const fresh = ids.filter((id) => !s.got[id]);
    fresh.forEach((id) => (s.got[id] = new Date().toISOString()));
    store(s);
    push(
      fresh.length
        ? fresh.map((id) => ({ id }))
        : repeat
          ? [{ id: repeat, again: true }]
          : [],
    );
  }
  const byScore = (n) => (n >= 10 ? 's10' : n === 9 ? 's9' : n === 8 ? 's8' : null);
  const isNight = (at) => new Date(at).getHours() < 5;

  // Lời của mèo linh vật theo điểm
  function cheer(n) {
    sessionStorage.setItem(
      'buddySay',
      n >= 8 ? 'Good job! 🌟 Meowww~~~~'
        : n >= 5 ? 'Tiềm năng đó! ✨'
          : 'Không sao, sửa một chút rồi thử lại nha 🐾',
    );
    dispatchEvent(new Event('buddy'));
  }

  function code({ score, problemId, at = new Date().toISOString() }, quiet) {
    const s = load(),
      ids = ['code1'];
    const rank = byScore(score);
    if (rank) ids.push(rank);
    else if (score >= 5) ids.push('mid');
    else if (score === 0) ids.push('zero');
    if (score === 10 && !s.code10.includes(problemId)) s.code10.push(problemId);
    if (s.code10.length >= 3) ids.push('code3');
    if (isNight(at)) ids.push('night');
    if (topicsDone(s.code10) >= 12) ids.push('wow');
    unlock(s, ids, quiet ? null : rank);
    if (!quiet) cheer(score);
  }

  // Boss gục sau 16 câu đúng, nên điểm = số câu đúng / số câu đã trả lời
  function quiz({ topic, correct, wrong, hp, passed }) {
    const s = load(),
      at = new Date().toISOString(),
      ids = [];
    const score = Math.round((10 * correct) / (correct + wrong || 1));
    s.quiz.push({ topic, score, passed, at });
    if (!passed) {
      if (!s.lost.includes(topic)) s.lost.push(topic);
      cheer(0);
      return store(s);
    }
    if (!s.won.includes(topic)) s.won.push(topic);
    ids.push('quiz1');
    const rank = byScore(score);
    if (rank) ids.push(rank);
    if (hp === 1) ids.push('close');
    if (s.lost.includes(topic)) ids.push('again');
    if (s.won.length >= 3) ids.push('boss3');
    if (s.won.length >= 12) ids.push('boss12');
    if (isNight(at)) ids.push('night');
    unlock(s, ids, rank || 'quiz1');
    cheer(score >= 5 ? score : 5);
    flush();
  }

  const preview = () => {
    push([{ id: 's10' }]);
    flush();
  };
  // Bài được giảng viên chấm (đã cập nhật sau khi nộp) đạt 10 điểm
  function graded() {
    const u = me(),
      db = JSON.parse(localStorage.getItem('db') || 'null');
    if (
      u.role === 'student' &&
      db?.submissions.some(
        (x) =>
          x.userId === u.id &&
          x.status === 'Đã chấm' &&
          x.score === 10 &&
          x.updatedAt !== x.createdAt,
      )
    )
      {
      const s = load();
      if (!s.got.goodjob) cheer(10);
      unlock(s, ['goodjob']);
    }
  }
  addEventListener('DOMContentLoaded', () => {
    if (me()) {
      graded();
      flush();
    }
  });
  return { LIST, load, code, quiz, flush, preview };
})();
