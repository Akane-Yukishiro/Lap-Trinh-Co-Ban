// ========== JS: Chạy C++ ==========
// Chạy và chấm mã C++ bằng chế độ giả lập trực tuyến:
// mã được gửi lên trình biên dịch Wandbox (bên thứ ba), cần có mạng.
const Runner = (() => {
  // Gửi yêu cầu POST, có giới hạn thời gian
  const post = async (url, body, ms) => {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(ms),
    });
    if (!res.ok) throw new Error('Máy chủ biên dịch trả lỗi ' + res.status);
    return res.json();
  };

  // Biên dịch trực tuyến qua Wandbox
  async function online(code, inputs, onStep = () => {}) {
    const results = [];
    for (const [i, stdin] of inputs.entries()) {
      onStep(i);
      const r = await post(
        'https://wandbox.org/api/compile.json',
        { compiler: 'gcc-head', code, stdin },
        30000,
      );
      if (r.status !== '0' && !r.program_output && /error:/.test(r.compiler_error || ''))
        return { compileError: r.compiler_error, results: [] };
      const err = r.signal
        ? 'Chương trình bị dừng: ' + r.signal
        : r.status !== '0'
          ? (r.program_error || '') + 'Mã thoát ' + r.status
          : '';
      results.push({ out: r.program_output || '', err });
    }
    return { compileError: '', results };
  }

  // So sánh đầu ra: bỏ qua khác biệt về khoảng trắng và xuống dòng
  // Chuẩn hoá khoảng trắng trước khi so kết quả
  const norm = (s) => s.trim().split(/\s+/).join(' ');

  // Chạy toàn bộ bộ test và cho điểm thang 10
  // Chấm code theo các bộ test
  async function grade(code, tests, onStep) {
    const r = await online(
      code,
      tests.map((t) => t.input),
      onStep,
    );
    const results = tests.map((t, i) => {
      const x = r.results[i];
      const pass =
        !r.compileError && !!x && !x.err && norm(x.out) === norm(t.expectedOutput);
      const actual = r.compileError
        ? 'Lỗi biên dịch:\n' + r.compileError
        : x.err
          ? (x.out ? x.out + '\n' : '') + x.err
          : x.out;
      return { testCaseId: t.id, pass, actual };
    });
    const passed = results.filter((x) => x.pass).length;
    // Làm tròn xuống để chỉ đạt 10 điểm khi đúng tất cả test
    return {
      compileError: r.compileError,
      results,
      passed,
      score: tests.length ? Math.floor((10 * passed) / tests.length) : 0,
    };
  }

  return { run: online, grade };
})();
