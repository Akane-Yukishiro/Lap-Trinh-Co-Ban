// ===== [TRANG 1] TỔNG QUAN BÀI TẬP - file làm việc chính =====
// ĐÃ CÓ: chỉ có dòng giữ chỗ "Trang chưa làm" bên dưới (thay dòng đó khi làm)
// CẦN LÀM:
//  1. Lấy db.topics (12 chủ đề), db.problems (topicId, title, difficulty, archived)
//  2. Nhóm bài theo chủ đề; bỏ bài archived === true
//  3. Mỗi bài là một thẻ class="card": tên bài + độ khó; dùng esc() cho chữ từ dữ liệu
//  4. Bấm thẻ -> visitor-problem-statements.html?id=... (KHÔNG trỏ sang
//     student-code-editor.html vì khách sẽ bị chuyển tới 403)
//  5. Nên có: ô lọc độ khó (Dễ / Trung bình), báo "Không có bài phù hợp"
//  Tham khảo cách lọc và vẽ danh sách: js/modules/student-problem-list.js
page((db, m) => m.textContent = 'Trang chưa làm: Tổng quan bài tập');
