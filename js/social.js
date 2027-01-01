// Đăng nhập Google/GitHub (dùng chung js/firebase.js)
function setupSocial(db, buttons, msg) {
  let fb; // tải sẵn để cửa sổ đăng nhập không bị chặn
  fire().then((x) => (fb = x), () => (msg.textContent = 'Không tải được Firebase.'));
  buttons.forEach((btn) => (btn.onclick = async () => {
    if (!fb) return (msg.textContent = 'Đang tải, hãy thử lại sau giây lát.');
    try {
      enter(await fb.social(btn.dataset.social === 'GitHub'));
    } catch (e) {
      msg.textContent = 'Đăng nhập thất bại: ' + (e.code || e.message);
    }
  }));
}
