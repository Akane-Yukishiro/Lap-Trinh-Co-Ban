// ========== JS: Quên mật khẩu (Firebase gửi email đặt lại) ==========
page((db, m) => {
  m.replaceChildren($('#forgot-view').content.cloneNode(true));
  const send = m.querySelector('#send'), msg = m.querySelector('.bad');
  send.onsubmit = async (e) => {
    e.preventDefault();
    try {
      await (await fire()).reset(send.contact.value.trim());
      msg.textContent = 'Nếu email đã đăng ký, bạn sẽ nhận được thư đặt lại mật khẩu.';
    } catch (err) {
      msg.textContent = 'Không gửi được: ' + (err.code || err.message);
    }
  };
});
