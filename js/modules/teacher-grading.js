// ========== JS: Chấm bài ==========
page((db, m) => {
  m.innerHTML =
    db.submissions
      .map(
        (s) =>
          /* HTML */ `<form class="card" data-id="${s.id}">
            <b
              >${esc(db.users.find((u) => u.id === s.userId).name)}:
              ${esc(db.problems.find((p) => p.id === s.problemId).title)}</b
            >
            <pre>${esc(s.code)}</pre>
            <input
              name="score"
              type="number"
              min="0"
              max="10"
              value="${s.score}"
              required
            />
            <select name="status">
              <option>Đã chấm</option>
              <option>Bị từ chối</option></select
            ><button>Lưu điểm</button> <small>${esc(s.status)}</small>
          </form>`,
      )
      .join('') || 'Chưa có bài nộp.';
  m.onsubmit = (e) => {
    e.preventDefault();
    const s = db.submissions.find((x) => x.id == e.target.dataset.id),
      f = e.target.elements;
    Object.assign(s, {
      score: Number(f.score.value),
      status: f.status.value,
      updatedAt: new Date().toISOString(),
    });
    save(db);
    e.target.querySelector('small').textContent = 'Đã lưu điểm';
  };
});
