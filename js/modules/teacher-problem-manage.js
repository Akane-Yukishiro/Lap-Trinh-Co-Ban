// ========== JS: Quản lý bài tập ==========
const LEVELS = ['Dễ', 'Trung bình', 'Khó'];
page((db, m) => {
  const options = (sel) =>
    LEVELS.map(
      (l) => /* HTML */ `<option${l === sel ? ' selected' : ''}>${l}</option>`,
    ).join('');
  const testRow = () =>
    '<div class="row test"><textarea name="in" rows="2" placeholder="Đầu vào (có thể để trống)"></textarea><textarea name="out" rows="2" placeholder="Đầu ra mong đợi" required></textarea></div>';
  m.innerHTML = /* HTML */ `<form id="new" class="card">
      <h2>Thêm bài tập</h2>
      <input name="title" placeholder="Tên bài" required maxlength="80" />
      <textarea name="statement" placeholder="Đề bài" required></textarea>
      <label
        >Chủ đề
        <select name="topic">
          ${db.topics.map((t) => /* HTML */ `<option value="${t.id}">${esc(t.name)}</option>`).join('')}
        </select></label
      >
      <label
        >Độ khó
        <select name="level">
          ${options('Dễ')}
        </select></label
      >
      <h3>Bộ test dùng để chấm</h3>
      <div id="tests">${testRow()}${testRow()}</div>
      <button type="button" id="more">Thêm test</button><button>Lưu bài tập</button>
    </form>
    <div id="list"></div>
    <div id="stats"></div>`;
  m.insertAdjacentHTML(
    'afterbegin',
    Home.banner(
      'Quản lý <span>bài tập</span>',
      'Thêm bài mới, chọn độ khó và cấu hình bộ test.',
    ),
  );

  const list = () => {
    const active = db.problems.filter((x) => !x.archived);
    $('#stats').className = 'numbers';
    $('#stats').innerHTML = /* HTML */ `<h2>Kho bài tập</h2>
      <div>
        ${LEVELS.map((l) => /* HTML */ `<article><b>${active.filter((x) => x.difficulty === l).length}</b>${l}</article>`).join('')}
      </div>`;
    $('#list').innerHTML = db.problems
      .map(
        (p) =>
          /* HTML */ `<div class="card row" data-id="${p.id}">
            <span
              ><b>${esc(p.title)}</b><br /><small
                >${db.testCases.filter((t) => t.problemId === p.id).length}
                test${p.archived ? ', đã lưu trữ' : ''}</small
              ></span
            >
            <select aria-label="Độ khó">
              ${options(p.difficulty)}</select
            ><button>${p.archived ? 'Khôi phục' : 'Lưu trữ'}</button>
          </div>`,
      )
      .reverse()
      .join('');
    $('#list')
      .querySelectorAll('[data-id]')
      .forEach((row) => {
        const p = db.problems.find((x) => x.id == row.dataset.id);
        const update = (change) => {
          Object.assign(p, change, { updatedAt: new Date().toISOString() });
          save(db);
          list();
        };
        row.querySelector('select').onchange = (e) =>
          update({ difficulty: e.target.value });
        row.querySelector('button').onclick = () => update({ archived: !p.archived });
      });
  };
  $('#more').onclick = () => $('#tests').insertAdjacentHTML('beforeend', testRow());
  $('#new').onsubmit = (e) => {
    e.preventDefault();
    const f = new FormData(e.target),
      now = new Date().toISOString(),
      id = Date.now(),
      stamp = { createdAt: now, updatedAt: now };
    db.problems.push({
      id,
      title: f.get('title').trim(),
      statement: f.get('statement').trim(),
      difficulty: f.get('level'),
      topicId: Number(f.get('topic')),
      languageId: 1,
      archived: false,
      ...stamp,
    });
    const outs = f.getAll('out');
    f.getAll('in').forEach((input, i) =>
      db.testCases.push({
        id: id + i + 1,
        problemId: id,
        input,
        expectedOutput: outs[i],
        match: 'exact',
        ...stamp,
      }),
    );
    save(db);
    e.target.reset();
    list();
  };
  list();
});
