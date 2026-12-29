// ========== JS: Chuỗi ngày ==========
// Chuỗi giữ lửa: bỏ trang càng lâu, boss càng giận
// ===== CHUỖI NGÀY HỌC (streak) của một người dùng =====
const Streak = (uid) => {
  // Đổi ngày giờ thành số thứ tự ngày theo giờ địa phương
  const day = (d) => Math.floor((d.getTime() - d.getTimezoneOffset() * 6e4) / 864e5);
  const today = day(new Date()),
    key = 'streak-' + uid;
  let s = JSON.parse(localStorage.getItem(key) || 'null'),
    back = false;
  if (!s || s.last !== today) {
    const away = s ? Math.max(0, today - s.last - 1) : 0;
    const count = s && today - s.last === 1 ? s.count + 1 : 1;
    s = { last: today, away, count, best: Math.max(count, s?.best || 0) };
    back = away > 0;
    localStorage.setItem(key, JSON.stringify(s));
  }
  const level = s.away >= 7 ? 3 : s.away >= 3 ? 2 : s.away >= 1 ? 1 : 0;
  const text = [
    'Boss đang yên. Giữ lửa nhé!',
    'Boss hơi bực rồi đó…',
    'Boss NỔI GIẬN! Bạn trốn đi đâu vậy?',
    'BOSS PHÁT ĐIÊN!!! Vào làm bài ngay!',
  ][level];
  const face = /* HTML */ `<span class="rage r${level}"
    >👾<i>${['', '💢', '💢💢', '🔥💢🔥'][level]}</i></span
  >`;
  // Hiển thị chuỗi lên giao diện
  const show = () => {
    const d = document.createElement('dialog');
    d.className = 'streak-box';
    d.innerHTML = `${face}<h2>${text}</h2><p>${s.away ? `Bạn đã vắng ${s.away} ngày.` : 'Bạn không bỏ ngày nào.'}<br>Chuỗi hiện tại: 🔥 ${s.count} ngày. Kỷ lục: ${s.best} ngày.</p><button>Vào học</button>`;
    d.querySelector('button').onclick = () => d.remove();
    document.body.appendChild(d);
    d.showModal();
  };
  const b = document.createElement('button');
  b.className = 'btn';
  b.title = 'Chuỗi giữ lửa';
  b.innerHTML = `🔥 ${s.count} ${face}`;
  b.onclick = show;
  $('header .menu').prepend(b);
  if (back) show();
};
