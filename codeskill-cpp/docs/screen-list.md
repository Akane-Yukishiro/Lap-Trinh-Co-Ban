# Bảng kiểm kê màn hình và phân công

| Vai trò | Mục tiêu | Nhiệm vụ | Màn hình | Tệp | CRUD/Trạng thái | Phụ trách |
|---|---|---|---|---|---|---|
| Khách | Giới thiệu khóa | Xem thư viện bài | Tổng quan bài tập | visitor-problem-overview.html | R | SV1 |
| Khách | Xem thử | Đọc đề mẫu | Đề bài mẫu | visitor-problem-statements.html | R | SV1 |
| Khách | Đóng góp | Đề xuất chủ đề | Góp ý chủ đề | visitor-topic-feedback.html | C/R | SV1 |
| Sinh viên | Chọn bài | Lọc độ khó, chủ đề | Danh sách bài tập | student-problem-list.html | R, Rỗng | SV1 |
| Sinh viên | Luyện code | Viết, tô màu, nộp | Trình soạn thảo | student-code-editor.html | C/R/U, Đang chờ | SV1 |
| Sinh viên | Xem kết quả | Xem ca đạt/không đạt | Kết quả test | student-test-result.html | R, Thành công/Lỗi | SV1 |
| Sinh viên | Xem tiến độ | Theo dõi điểm | Bảng điều khiển SV | student-dashboard.html | R | SV2 |
| Sinh viên | Hiểu code | Giải thích, chạy từng bước | Giải thích code | student-code-explain.html | R, Đang tải/Rỗng | SV2 |
| Sinh viên | Ôn lý thuyết | Làm quiz | Trắc nghiệm | student-program-quiz.html | C/R, Hoàn thành | SV2 |
| Giảng viên | Nắm tình hình | Xem tổng quan lớp | Bảng điều khiển GV | teacher-dashboard.html | R | SV3 |
| Giảng viên | Soạn bài | Thêm, sửa, lưu trữ | Quản lý bài tập | teacher-problem-manage.html | C/R/U/D (Lưu trữ) | SV3 |
| Giảng viên | Kiểm thử bài | Cấu hình input/output | Cấu hình bộ test | teacher-test-case-build.html | C/R/U | SV3 |
| Giảng viên | Chấm bài | Chấm, chỉnh điểm | Chấm bài | teacher-grading.html | C/R/U, Bị từ chối | SV3 |
| Giảng viên | Đánh giá lớp | Báo cáo theo chủ đề | Phân tích năng lực | teacher-analysis.html | R | SV3 |
| Quản trị | Vận hành | Xem tổng quan hệ thống | Bảng điều khiển QT | admin-dashboard.html | R | SV2 |
| Quản trị | Quản lý tài khoản | Sửa, phân quyền, khóa | Quản lý người dùng | admin-user-management.html | C/R/U/D (Vô hiệu hóa) | SV2 |
| Quản trị | Cấu hình | Ngôn ngữ, chủ đề, độ khó | Cấu hình hệ thống | admin-problem-config.html | C/R/U, Lưu trữ | SV2 |

## Màn hình dùng chung
- index.html: Trang chủ (SV1)
- 403.html: Không có quyền (SV1)
- 404.html: Không tìm thấy (SV1)
- login.html: Đăng nhập (SV2)
- register.html: Đăng ký (SV2)
- forgot-password.html: Quên mật khẩu (SV2)
- profile.html: Hồ sơ (SV3)
- settings.html: Cài đặt (SV3)
- notifications.html: Thông báo (SV3)

## Làm thêm ngoài đề (SV3, làm sau cùng)
- teacher-classes.html: tạo lớp, thêm sinh viên
- chat.html: kênh chung và kênh theo lớp

## Trách nhiệm chéo
- SV1: tô màu cú pháp, responsive
- SV2: JavaScript, dữ liệu mock, review PR
- SV3: bố cục, điều hướng, tích hợp, phát hành
