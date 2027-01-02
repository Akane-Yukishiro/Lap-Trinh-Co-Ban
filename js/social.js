// ========== JS: Đăng nhập mạng xã hội ==========
// Đăng nhập Google/GitHub bằng Firebase Authentication
// ===== ĐĂNG NHẬP MẠNG XÃ HỘI (Firebase) =====
const FB = 'https://www.gstatic.com/firebasejs/13.5.1/';

// Gắn sự kiện cho các nút Google / GitHub
function setupSocial(db, buttons, msg, roleGetter) {
  let fb;
  // Tải sẵn để khi bấm nút, cửa sổ đăng nhập không bị trình duyệt chặn
  if (FIREBASE_CONFIG.apiKey)
    Promise.all([import(FB + 'firebase-app.js'), import(FB + 'firebase-auth.js')])
      .then(async ([app, A]) => {
        const auth = A.getAuth(app.initializeApp(FIREBASE_CONFIG));
        await A.setPersistence(auth, A.inMemoryPersistence);
        fb = { A, auth };
      })
      .catch(
        () => (msg.textContent = 'Không tải được Firebase. Kiểm tra mạng và cấu hình.'),
      );

  buttons.forEach(
    (btn) =>
      (btn.onclick = async () => {
        if (!FIREBASE_CONFIG.apiKey)
          return (msg.textContent = 'Chưa cấu hình Firebase (js/firebase-config.js).');
        if (!fb) return (msg.textContent = 'Đang tải, hãy thử lại sau giây lát.');
        const { A, auth } = fb;
        const github = btn.dataset.social === 'GitHub';
        const provider = github ? new A.GithubAuthProvider() : new A.GoogleAuthProvider();
        if (github) provider.addScope('user:email');
        try {
          const { user } = await A.signInWithPopup(auth, provider);
          const email = user.email || user.providerData.find((p) => p.email)?.email;
          if (!email) return (msg.textContent = 'Tài khoản này không chia sẻ email.');
          let u = db.users.find((x) => x.email.toLowerCase() === email.toLowerCase());
          if (u && !u.active) return (msg.textContent = 'Tài khoản đã bị khóa.');
          if (!u) {
            const now = new Date().toISOString();
            u = {
              id: Date.now(),
              name: user.displayName || email.split('@')[0],
              email,
              password: null,
              role: roleGetter?.() === 'teacher' ? 'teacher' : 'student',
              active: true,
              createdAt: now,
              updatedAt: now,
            };
            db.users.push(u);
            save(db);
          }
          sessionStorage.removeItem('me');
          localStorage.setItem(
            'me',
            JSON.stringify({ id: u.id, name: u.name, role: u.role }),
          );
          location.href =
            {
              student: 'student-problem-list',
              teacher: 'teacher-dashboard',
              admin: 'admin-dashboard',
            }[u.role] + '.html';
        } catch (e) {
          msg.textContent =
            {
              'auth/popup-closed-by-user': 'Bạn đã đóng cửa sổ đăng nhập.',
              'auth/popup-blocked':
                'Trình duyệt đã chặn cửa sổ đăng nhập. Hãy cho phép popup.',
              'auth/account-exists-with-different-credential':
                'Email này đã dùng cách đăng nhập khác.',
              'auth/unauthorized-domain': 'Tên miền chưa được cho phép trong Firebase.',
              'auth/operation-not-allowed':
                'Cách đăng nhập này chưa được bật trong Firebase.',
            }[e.code] || 'Đăng nhập thất bại: ' + e.code;
        }
      }),
  );
}
