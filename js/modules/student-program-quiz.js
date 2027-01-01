// ========== JS: Trắc nghiệm ==========
page((db, main) => {
  const quizSets = [
    {
      topic: 'Cấu trúc chương trình',
      questions: [
        {"q": "Chương trình C++ bắt đầu chạy từ đâu?", "a": ["Biến toàn cục", "Hàm main()", "Hàm được viết đầu tiên", "Dòng #include đầu tiên"], "correct": 1, "explain": "main() là điểm bắt đầu."},
        {"q": "Thư viện nào cần để dùng cout?", "a": ["<vector>", "<cmath>", "<iostream>", "<string>"], "correct": 2, "explain": "cout khai báo trong <iostream>."},
        {"q": "Ký hiệu nào kết thúc một câu lệnh?", "a": [";", ".", ":", ","], "correct": 0, "explain": "Câu lệnh kết thúc bằng dấu ;"},
        {"q": "Đâu là chú thích một dòng?", "a": ["# ghi chú", "** ghi chú", "// ghi chú", "<!-- ghi chú -->"], "correct": 2, "explain": "// chú thích đến hết dòng."},
        {"q": "Cặp ký hiệu nào bao một khối lệnh?", "a": ["< >", "[ ]", "( )", "{ }"], "correct": 3, "explain": "Khối lệnh nằm trong { }."},
        {"q": "using namespace std; giúp gì?", "a": ["Khai báo hàm main", "Nạp thư viện iostream", "Chạy chương trình nhanh hơn", "Viết cout thay cho std::cout"], "correct": 3, "explain": "Nó cho phép bỏ tiền tố std::"},
        {"q": "return 0; trong main() thường báo điều gì?", "a": ["Chương trình bị lỗi", "Chương trình kết thúc thành công", "Xóa toàn bộ biến", "Chạy lại từ đầu"], "correct": 1, "explain": "0 là mã thoát thành công."},
        {"q": "cout << \"A\" << \"B\"; in ra gì?", "a": ["A rồi xuống dòng B", "BA", "A B", "AB"], "correct": 3, "explain": "cout không tự thêm dấu cách."},
        {"q": "cout << \"A\\nB\"; in ra gì?", "a": ["A\\nB", "AnB", "AB", "A và B trên hai dòng"], "correct": 3, "explain": "\\n là ký tự xuống dòng."},
        {"q": "cout << 2 + 3; in ra gì?", "a": ["2 + 3", "5", "23", "Lỗi biên dịch"], "correct": 1, "explain": "Biểu thức được tính trước khi in."},
        {"q": "cout << \"2+3=\" << 2+3; in ra gì?", "a": ["5=5", "2+3=5", "2+3=2+3", "2+3=23"], "correct": 1, "explain": "Phần trong ngoặc kép in nguyên văn."},
        {"q": "Để nhập hai số a, b, lệnh nào đúng?", "a": ["cin >> a >> b;", "cin >> a, b;", "cout >> a >> b;", "cin << a << b;"], "correct": 0, "explain": "cin dùng >> cho từng biến."},
        {"q": "Thiếu dấu ; sau một câu lệnh gây ra gì?", "a": ["Kết quả sai nhưng vẫn chạy", "Lỗi biên dịch", "Không ảnh hưởng", "Lỗi khi đang chạy"], "correct": 1, "explain": "Trình biên dịch phát hiện lỗi cú pháp."},
        {"q": "Khác biệt của endl so với '\\n'?", "a": ["endl còn đẩy bộ đệm (flush)", "'\\n' chỉ dùng trong file", "endl chạy nhanh hơn", "endl không xuống dòng"], "correct": 0, "explain": "endl = xuống dòng + flush."},
        {"q": "cout << \"Hi\"; // cout << \"Bye\"; in ra gì?", "a": ["Bye", "Lỗi biên dịch", "HiBye", "Hi"], "correct": 3, "explain": "Phần sau // bị bỏ qua."},
        {"q": "Gọi hàm f() trong main khi f định nghĩa bên dưới main, cần gì?", "a": ["Khai báo nguyên mẫu f trước main", "Không cần gì", "Đổi tên f thành main2", "Thêm #include <f>"], "correct": 0, "explain": "Tên phải được khai báo trước khi dùng."},
        {"q": "cout << 'A' + 1; in ra gì?", "a": ["Lỗi biên dịch", "B", "A1", "66"], "correct": 3, "explain": "char được đổi thành int: 65 + 1."},
        {"q": "Dòng #include được xử lý ở giai đoạn nào?", "a": ["Liên kết", "Tiền xử lý", "Khi chương trình chạy", "Sau biên dịch"], "correct": 1, "explain": "Bộ tiền xử lý chèn nội dung thư viện."},
        {"q": "Lỗi \"undefined reference\" thường xuất hiện ở bước nào?", "a": ["Liên kết (linking)", "Khi đang chạy", "Tiền xử lý", "Nhập dữ liệu"], "correct": 0, "explain": "Đã khai báo nhưng không tìm thấy định nghĩa."},
        {"q": "int x = 1; { int x = 2; } cout << x; in ra gì?", "a": ["2", "1", "3", "Lỗi biên dịch"], "correct": 1, "explain": "x bên trong chỉ sống trong khối của nó."},
      ],
    },
    {
      topic: 'Biến và kiểu dữ liệu',
      questions: [
        {"q": "Kiểu nào lưu số nguyên?", "a": ["char", "float", "int", "bool"], "correct": 2, "explain": "int là kiểu số nguyên."},
        {"q": "Kiểu nào lưu một ký tự?", "a": ["string", "char", "int", "double"], "correct": 1, "explain": "char lưu một ký tự."},
        {"q": "bool có những giá trị nào?", "a": ["true và false", "Mọi số thực", "Chỉ số 2", "Các chuỗi"], "correct": 0, "explain": "bool là kiểu logic."},
        {"q": "Tên biến nào hợp lệ?", "a": ["diem-1", "int", "1diem", "diem_1"], "correct": 3, "explain": "Tên không bắt đầu bằng số, không trùng từ khóa."},
        {"q": "Khai báo hằng số bằng từ khóa nào?", "a": ["const", "let", "fixed", "static"], "correct": 0, "explain": "const không cho gán lại."},
        {"q": "Cách khai báo char đúng là gì?", "a": ["Char c = 'A';", "char c = 'A';", "char c = \"A\";", "char c = A1;"], "correct": 1, "explain": "Ký tự dùng nháy đơn."},
        {"q": "Kiểu nào chính xác hơn cho số thực?", "a": ["int", "float", "double", "bool"], "correct": 2, "explain": "double có độ chính xác cao hơn."},
        {"q": "int x = 3.9; thì x bằng bao nhiêu?", "a": ["4", "3", "3.9", "0"], "correct": 1, "explain": "Phần thập phân bị cắt bỏ."},
        {"q": "int a = 7, b = 2; a / b bằng?", "a": ["1", "3", "4", "3.5"], "correct": 1, "explain": "Chia hai số nguyên cho kết quả nguyên."},
        {"q": "double d = 7 / 2; d bằng?", "a": ["3.5", "4", "2", "3"], "correct": 3, "explain": "7/2 tính theo số nguyên trước khi gán."},
        {"q": "Biểu thức nào cho 3.5?", "a": ["7 / 2.0", "7 / 2", "7 % 2", "int(7.0 / 2)"], "correct": 0, "explain": "Một toán hạng là số thực."},
        {"q": "Biến cục bộ int chưa khởi tạo có giá trị gì?", "a": ["Không xác định", "Rỗng", "Luôn bằng 0", "Luôn bằng -1"], "correct": 0, "explain": "Đọc nó là hành vi không xác định."},
        {"q": "char c = 'a'; c = c + 2; c là gì?", "a": ["99 dạng chuỗi", "'b'", "'a2'", "'c'"], "correct": 3, "explain": "Mã ký tự tăng 2."},
        {"q": "Kiểu nào phù hợp để lưu 10000000000?", "a": ["short", "long long", "char", "int"], "correct": 1, "explain": "Giá trị vượt giới hạn int 32 bit."},
        {"q": "bool b = -5; cout << b; in ra?", "a": ["0", "1", "-5", "false"], "correct": 1, "explain": "Giá trị khác 0 đổi thành true."},
        {"q": "auto x = 5.0; x có kiểu gì?", "a": ["double", "int", "float", "auto"], "correct": 0, "explain": "Hằng 5.0 có kiểu double."},
        {"q": "int a = 5, b = 2; (double)(a / b) bằng?", "a": ["3", "2", "2.5", "0.4"], "correct": 1, "explain": "Chia nguyên trước rồi mới ép kiểu."},
        {"q": "unsigned int u = 0; u--; u bằng?", "a": ["Lỗi biên dịch", "Giá trị lớn nhất của unsigned int", "-1", "0"], "correct": 1, "explain": "Số không dấu quay vòng."},
        {"q": "0.1 + 0.2 == 0.3 với double cho gì?", "a": ["0.3", "false", "Lỗi biên dịch", "true"], "correct": 1, "explain": "Số thực nhị phân có sai số."},
        {"q": "int x = 10; int &r = x; r = 20; x bằng?", "a": ["30", "Không xác định", "20", "10"], "correct": 2, "explain": "r là tên khác của x."},
      ],
    },
    {
      topic: 'Toán tử',
      questions: [
        {"q": "Toán tử lấy phần dư là gì?", "a": ["/", "mod", "//", "%"], "correct": 3, "explain": "% lấy phần dư số nguyên."},
        {"q": "So sánh bằng dùng toán tử nào?", "a": ["!=", "=", ":=", "=="], "correct": 3, "explain": "= là gán, == là so sánh."},
        {"q": "Toán tử \"và\" logic là gì?", "a": ["!", "&", "||", "&&"], "correct": 3, "explain": "&& đúng khi cả hai đúng."},
        {"q": "10 % 3 bằng?", "a": ["3", "3.33", "1", "0"], "correct": 2, "explain": "10 = 3*3 + 1."},
        {"q": "2 + 3 * 4 bằng?", "a": ["9", "14", "20", "24"], "correct": 1, "explain": "Nhân trước cộng."},
        {"q": "x = 5; x += 3; x bằng?", "a": ["3", "15", "8", "5"], "correct": 2, "explain": "x = x + 3."},
        {"q": "!(5 > 3) có giá trị?", "a": ["false", "3", "5", "true"], "correct": 0, "explain": "Phủ định của true."},
        {"q": "(4 > 2) || (1 > 9) có giá trị?", "a": ["true", "9", "false", "4"], "correct": 0, "explain": "Chỉ cần một vế đúng."},
        {"q": "int i = 5; int j = i++; i, j là?", "a": ["i=5, j=6", "i=6, j=5", "i=6, j=6", "i=5, j=5"], "correct": 1, "explain": "Hậu tố trả giá trị cũ."},
        {"q": "int i = 5; int j = ++i; i, j là?", "a": ["i=5, j=5", "i=5, j=6", "i=6, j=5", "i=6, j=6"], "correct": 3, "explain": "Tiền tố tăng rồi mới trả."},
        {"q": "(2 + 3) * 4 % 7 bằng?", "a": ["5", "6", "2", "20"], "correct": 1, "explain": "20 % 7 = 6."},
        {"q": "17 / 5 + 17 % 5 bằng?", "a": ["4", "3", "5", "6"], "correct": 2, "explain": "3 + 2 = 5."},
        {"q": "x > 0 ? \"A\" : \"B\" với x = -1 cho?", "a": ["B", "false", "-1", "A"], "correct": 0, "explain": "Điều kiện sai nên lấy vế sau."},
        {"q": "int x = 0; if (x = 5) cout << x; in ra?", "a": ["Không in gì", "0", "Lỗi biên dịch", "5"], "correct": 3, "explain": "Gán 5 cho x, giá trị 5 là đúng."},
        {"q": "int a = 0; bool b = (a != 0 && 10 / a > 1); điều gì xảy ra?", "a": ["Lỗi chia cho 0", "b là true", "b là false, không chia", "Lỗi biên dịch"], "correct": 2, "explain": "&& đánh giá ngắn mạch."},
        {"q": "5 & 3 bằng?", "a": ["1", "8", "true", "7"], "correct": 0, "explain": "101 & 011 = 001."},
        {"q": "5 | 3 bằng?", "a": ["7", "6", "8", "1"], "correct": 0, "explain": "101 | 011 = 111."},
        {"q": "1 << 4 bằng?", "a": ["5", "16", "4", "8"], "correct": 1, "explain": "Dịch trái 4 bit = 2^4."},
        {"q": "-7 % 3 trong C++11 trở lên bằng?", "a": ["-1", "2", "1", "-2"], "correct": 0, "explain": "Dấu của dư theo số bị chia."},
        {"q": "6 ^ 6 ^ 9 bằng?", "a": ["6", "0", "9", "21"], "correct": 2, "explain": "x ^ x = 0 và 0 ^ 9 = 9."},
      ],
    },
    {
      topic: 'Câu điều kiện',
      questions: [
        {"q": "Đoạn code sau in ra gì?", "code": "int x = 7;\nif (x > 5) cout << \"Lon\";\nelse cout << \"Nho\";", "a": ["LonNho", "7", "Lon", "Nho"], "correct": 2, "explain": "7 > 5 đúng."},
        {"q": "Đoạn code sau in ra gì?", "code": "int x = 4;\nif (x % 2 == 0) cout << \"Chan\";\nelse cout << \"Le\";", "a": ["Chan", "4", "Le", "ChanLe"], "correct": 0, "explain": "4 chia hết cho 2."},
        {"q": "Đoạn code sau in ra gì?", "code": "int x = 3;\nif (x > 5) cout << \"A\";\ncout << \"B\";", "a": ["AB", "A", "B", "Không in gì"], "correct": 2, "explain": "if không ngoặc chỉ quản một lệnh."},
        {"q": "Đoạn code sau in ra gì?", "code": "int d = 8;\nif (d >= 8) cout << \"Gioi\";\nelse if (d >= 5) cout << \"Dat\";\nelse cout << \"Rot\";", "a": ["GioiDat", "Gioi", "Rot", "Dat"], "correct": 1, "explain": "Nhánh đúng đầu tiên được chọn."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a = 2, b = 9;\ncout << (a > b ? a : b);", "a": ["2", "11", "1", "9"], "correct": 3, "explain": "Lấy số lớn hơn."},
        {"q": "Đoạn code sau in ra gì?", "code": "int x = 0;\nif (x) cout << \"Yes\";\nelse cout << \"No\";", "a": ["Yes", "0", "No", "YesNo"], "correct": 2, "explain": "0 là false."},
        {"q": "Đoạn code sau in ra gì?", "code": "int x = -3;\nif (x < 0) x = -x;\ncout << x;", "a": ["0", "3", "-3", "6"], "correct": 1, "explain": "Đổi dấu số âm."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a = 5, b = 10;\nif (a > 3 && b < 10) cout << 1;\nelse cout << 2;", "a": ["1", "2", "12", "Không in gì"], "correct": 1, "explain": "b < 10 sai."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a = 5, b = 10;\nif (a > 7 || b == 10) cout << 1;\nelse cout << 2;", "a": ["Không in gì", "2", "12", "1"], "correct": 3, "explain": "Một vế đúng là đủ."},
        {"q": "Đoạn code sau in ra gì?", "code": "int x = 12;\nif (x > 10)\n  if (x % 2) cout << \"P\";\n  else cout << \"Q\";", "a": ["Q", "Không in gì", "P", "PQ"], "correct": 0, "explain": "else đi với if gần nhất."},
        {"q": "Đoạn code sau in ra gì?", "code": "int x = 2;\nswitch (x) {\n  case 1: cout << \"A\"; break;\n  case 2: cout << \"B\"; break;\n  default: cout << \"C\";\n}", "a": ["C", "BC", "B", "A"], "correct": 2, "explain": "Vào case 2 rồi break."},
        {"q": "Đoạn code sau in ra gì?", "code": "int x = 2;\nswitch (x) {\n  case 1: cout << \"A\";\n  case 2: cout << \"B\";\n  case 3: cout << \"C\"; break;\n  default: cout << \"D\";\n}", "a": ["ABC", "BC", "B", "BCD"], "correct": 1, "explain": "Thiếu break nên chạy tiếp."},
        {"q": "Đoạn code sau in ra gì?", "code": "int x = 9;\nswitch (x) {\n  default: cout << \"D\";\n  case 1: cout << \"A\"; break;\n}", "a": ["D", "Không in gì", "DA", "A"], "correct": 2, "explain": "default không có break."},
        {"q": "Đoạn code sau in ra gì?", "code": "int x = 5;\nif (x = 0) cout << \"A\";\nelse cout << \"B\" << x;", "a": ["A", "B5", "B0", "A0"], "correct": 2, "explain": "Đây là phép gán x = 0."},
        {"q": "Đoạn code sau in ra gì?", "code": "int x = 1;\nif (x > 5);\ncout << \"Hi\";", "a": ["Hi", "Không in gì", "1", "Lỗi biên dịch"], "correct": 0, "explain": "Dấu ; kết thúc if."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a = 0, b = 0;\nif (a++ && ++b) {}\ncout << a << b;", "a": ["11", "00", "01", "10"], "correct": 3, "explain": "a++ trả 0 nên bỏ qua ++b."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a = 1, b = 0;\nif (a++ || ++b) {}\ncout << a << b;", "a": ["21", "10", "20", "11"], "correct": 2, "explain": "|| đã đúng nên bỏ qua ++b."},
        {"q": "Đoạn code sau in ra gì?", "code": "int y = 2000;\ncout << ((y%4==0 && y%100!=0) || y%400==0);", "a": ["0", "2000", "4", "1"], "correct": 3, "explain": "2000 chia hết cho 400."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a = 3, b = 8, c = 5;\nint m = a;\nif (b > m) m = b;\nif (c > m) m = c;\ncout << m;", "a": ["3", "16", "5", "8"], "correct": 3, "explain": "m giữ số lớn nhất."},
        {"q": "Đoạn code sau in ra gì?", "code": "int n = 15;\nstring s = n%15==0 ? \"FB\" : n%3==0 ? \"F\" : \"B\";\ncout << s;", "a": ["FBF", "F", "B", "FB"], "correct": 3, "explain": "Điều kiện đầu đã đúng."},
      ],
    },
    {
      topic: 'Vòng lặp',
      questions: [
        {"q": "Đoạn code sau in ra gì?", "code": "for (int i = 1; i <= 3; i++) cout << i;", "a": ["1234", "012", "123", "6"], "correct": 2, "explain": "i đi từ 1 đến 3."},
        {"q": "Đoạn code sau in ra gì?", "code": "for (int i = 0; i < 4; i++) cout << i;", "a": ["1234", "0123", "01234", "123"], "correct": 1, "explain": "Dừng khi i = 4."},
        {"q": "Đoạn code sau in ra gì?", "code": "int i = 3;\nwhile (i > 0) cout << i--;", "a": ["210", "123", "321", "3210"], "correct": 2, "explain": "In giá trị cũ rồi giảm."},
        {"q": "Đoạn code sau in ra gì?", "code": "int s = 0;\nfor (int i = 1; i <= 4; i++) s += i;\ncout << s;", "a": ["6", "4", "10", "15"], "correct": 2, "explain": "1+2+3+4."},
        {"q": "Đoạn code sau in ra gì?", "code": "for (int i = 0; i < 10; i += 3) cout << i;", "a": ["036", "0369 10", "369", "0369"], "correct": 3, "explain": "Bước nhảy 3."},
        {"q": "Đoạn code sau in ra gì?", "code": "int i = 10;\ndo { cout << i; } while (i < 5);", "a": ["1011", "10", "5", "Không in gì"], "correct": 1, "explain": "do-while chạy ít nhất một lần."},
        {"q": "Đoạn code sau in ra gì?", "code": "for (int i = 1; i <= 5; i++) {\n  if (i == 3) continue;\n  cout << i;\n}", "a": ["1245", "12", "345", "12345"], "correct": 0, "explain": "continue bỏ qua một lượt."},
        {"q": "Đoạn code sau in ra gì?", "code": "for (int i = 1; i <= 5; i++) {\n  if (i == 3) break;\n  cout << i;\n}", "a": ["1245", "12", "45", "123"], "correct": 1, "explain": "break thoát vòng lặp."},
        {"q": "Đoạn code sau in ra gì?", "code": "int p = 1;\nfor (int i = 0; i < 5; i++) p *= 2;\ncout << p;", "a": ["16", "10", "32", "64"], "correct": 2, "explain": "2 mũ 5."},
        {"q": "Đoạn code sau in ra gì?", "code": "int n = 1234, c = 0;\nwhile (n) { n /= 10; c++; }\ncout << c;", "a": ["10", "4", "0", "3"], "correct": 1, "explain": "Đếm số chữ số."},
        {"q": "Đoạn code sau in ra gì?", "code": "int n = 345, s = 0;\nwhile (n) { s += n % 10; n /= 10; }\ncout << s;", "a": ["543", "12", "345", "3"], "correct": 1, "explain": "Tổng chữ số."},
        {"q": "Đoạn code sau in ra gì?", "code": "for (int i = 0; i < 3; i++);\ncout << \"X\";", "a": ["Không in gì", "X", "XX", "XXX"], "correct": 1, "explain": "Dấu ; làm thân vòng lặp rỗng."},
        {"q": "Đoạn code sau in ra gì?", "code": "int c = 0;\nfor (int i = 0; i < 3; i++)\n  for (int j = 0; j < 4; j++) c++;\ncout << c;", "a": ["12", "16", "9", "7"], "correct": 0, "explain": "3 x 4 lần."},
        {"q": "Đoạn code sau in ra gì?", "code": "for (int i = 1; i <= 3; i++) {\n  for (int j = 1; j <= i; j++) cout << '*';\n  cout << ' ';\n}", "a": ["* ** ***", "******", "*** *** ***", "*** ** *"], "correct": 0, "explain": "Số sao bằng i."},
        {"q": "Đoạn code sau in ra gì?", "code": "int n = 256, r = 0;\nwhile (n > 1) { n /= 2; r++; }\ncout << r;", "a": ["9", "128", "8", "7"], "correct": 2, "explain": "256 = 2 mũ 8."},
        {"q": "Đoạn code sau in ra gì?", "code": "int n = 123, r = 0;\nwhile (n) { r = r*10 + n%10; n /= 10; }\ncout << r;", "a": ["6", "32", "321", "123"], "correct": 2, "explain": "Đảo ngược số."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a = 48, b = 18;\nwhile (b) { int t = a % b; a = b; b = t; }\ncout << a;", "a": ["6", "2", "18", "12"], "correct": 0, "explain": "Thuật toán Euclid."},
        {"q": "Đoạn code sau in ra gì?", "code": "int i = 0;\nwhile (i++ < 3);\ncout << i;", "a": ["4", "3", "2", "0"], "correct": 0, "explain": "Lần so sánh cuối vẫn tăng i."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a = 1, b = 1;\nfor (int i = 0; i < 4; i++) {\n  int t = a + b; a = b; b = t;\n}\ncout << b;", "a": ["16", "8", "13", "5"], "correct": 1, "explain": "Dãy Fibonacci."},
        {"q": "Đoạn code sau in ra gì?", "code": "int c = 0;\nfor (int i = 0; i < 5; i++)\n  for (int j = i + 1; j < 5; j++) c++;\ncout << c;", "a": ["10", "15", "25", "20"], "correct": 0, "explain": "4+3+2+1."},
      ],
    },
    {
      topic: 'Mảng',
      questions: [
        {"q": "Đoạn code sau in ra gì?", "code": "int a[] = {4, 7, 9};\ncout << a[0];", "a": ["0", "4", "9", "7"], "correct": 1, "explain": "Chỉ số bắt đầu từ 0."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a[] = {4, 7, 9};\ncout << a[2];", "a": ["7", "9", "4", "2"], "correct": 1, "explain": "a[2] là phần tử thứ ba."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a[] = {1, 2, 3};\na[1] = 8;\ncout << a[0] << a[1] << a[2];", "a": ["183", "123", "128", "823"], "correct": 0, "explain": "Gán lại phần tử giữa."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a[5] = {1, 2};\ncout << a[1] + a[4];", "a": ["2", "Giá trị rác", "1", "3"], "correct": 0, "explain": "Phần tử còn lại bằng 0."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a[] = {2, 4, 6, 8};\ncout << sizeof(a) / sizeof(a[0]);", "a": ["3", "16", "4", "8"], "correct": 2, "explain": "Số phần tử của mảng."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a[] = {3, 1, 2}, s = 0;\nfor (int x : a) s += x;\ncout << s;", "a": ["6", "5", "312", "3"], "correct": 0, "explain": "Tổng các phần tử."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a[] = {5, 6, 7};\nfor (int i = 2; i >= 0; i--) cout << a[i];", "a": ["18", "76", "765", "567"], "correct": 2, "explain": "Duyệt ngược."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a[] = {3, 9, 4}, m = a[0];\nfor (int x : a) if (x > m) m = x;\ncout << m;", "a": ["3", "9", "16", "4"], "correct": 1, "explain": "Tìm lớn nhất."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a[] = {1, 2, 3, 4, 5}, c = 0;\nfor (int x : a) if (x % 2 == 0) c++;\ncout << c;", "a": ["3", "6", "5", "2"], "correct": 3, "explain": "Đếm số chẵn."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a[] = {1, 2, 3};\nfor (int x : a) x *= 2;\ncout << a[2];", "a": ["6", "2", "3", "4"], "correct": 2, "explain": "x chỉ là bản sao."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a[] = {1, 2, 3};\nfor (int &x : a) x *= 2;\ncout << a[2];", "a": ["3", "4", "6", "2"], "correct": 2, "explain": "& sửa trực tiếp phần tử."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a[] = {2, 0, 1};\ncout << a[a[0]];", "a": ["0", "1", "3", "2"], "correct": 1, "explain": "a[0] = 2 nên lấy a[2]."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a[4] = {1};\ncout << a[0] + a[3];", "a": ["Giá trị rác", "1", "4", "2"], "correct": 1, "explain": "a[3] bằng 0."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a[] = {1, 2, 3, 4};\nfor (int i = 1; i < 4; i++) a[i] += a[i-1];\ncout << a[3];", "a": ["10", "9", "7", "4"], "correct": 0, "explain": "Tổng cộng dồn."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a[2][3] = {{1,2,3},{4,5,6}};\ncout << a[1][0];", "a": ["5", "4", "1", "2"], "correct": 1, "explain": "Hàng 1, cột 0."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a[] = {10, 20, 30};\ncout << *(a + 1);", "a": ["10", "30", "20", "11"], "correct": 2, "explain": "Tương đương a[1]."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a[] = {1, 2, 3, 4};\nfor (int i = 0; i < 2; i++) swap(a[i], a[3-i]);\nfor (int x : a) cout << x;", "a": ["3412", "2143", "1234", "4321"], "correct": 3, "explain": "Đảo mảng."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a[] = {4, 1, 3};\nsort(a, a + 3);\ncout << a[0] << a[2];", "a": ["13", "14", "41", "43"], "correct": 1, "explain": "Sắp xếp tăng dần."},
        {"q": "Đoạn code sau in ra gì?", "code": "int f[3] = {};\nfor (char c : string(\"abcab\")) f[c - 'a']++;\ncout << f[0] << f[1] << f[2];", "a": ["111", "221", "212", "122"], "correct": 1, "explain": "Đếm tần suất ký tự."},
        {"q": "Đoạn code sau in ra gì?", "code": "int a[][2] = {{1,2},{3,4}}, s = 0;\nfor (int i = 0; i < 2; i++) s += a[i][i];\ncout << s;", "a": ["3", "10", "5", "7"], "correct": 2, "explain": "Tổng đường chéo chính."},
      ],
    },
    {
      topic: 'Hàm',
      questions: [
        {
          q: 'Trong C++, phát biểu nào đúng về Kiểu trả về void?',
          a: [
            'khai báo biến toàn cục.',
            'bắt buộc hàm trả về chuỗi.',
            'cho biết hàm không trả về giá trị.',
            'cho biết hàm luôn trả về số nguyên.',
          ],
          correct: 2,
          explain: 'cho biết hàm không trả về giá trị.',
        },
        {
          q: 'Khi học phần “Hàm”, cần hiểu Kiểu trả về void như thế nào?',
          a: [
            'cho biết hàm luôn trả về số nguyên.',
            'cho biết hàm không trả về giá trị.',
            'khai báo biến toàn cục.',
            'bắt buộc hàm trả về chuỗi.',
          ],
          correct: 1,
          explain: 'cho biết hàm không trả về giá trị.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác Kiểu trả về void?',
          a: [
            'cho biết hàm không trả về giá trị.',
            'bắt buộc hàm trả về chuỗi.',
            'cho biết hàm luôn trả về số nguyên.',
            'khai báo biến toàn cục.',
          ],
          correct: 0,
          explain: 'cho biết hàm không trả về giá trị.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với Kiểu trả về void?',
          a: [
            'cho biết hàm luôn trả về số nguyên.',
            'khai báo biến toàn cục.',
            'bắt buộc hàm trả về chuỗi.',
            'cho biết hàm không trả về giá trị.',
          ],
          correct: 3,
          explain: 'cho biết hàm không trả về giá trị.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về return?',
          a: [
            'in dữ liệu ra màn hình.',
            'trả về giá trị hoặc kết thúc hàm.',
            'bắt đầu vòng lặp.',
            'khai báo tham số.',
          ],
          correct: 1,
          explain: 'trả về giá trị hoặc kết thúc hàm.',
        },
        {
          q: 'Khi học phần “Hàm”, cần hiểu return như thế nào?',
          a: [
            'trả về giá trị hoặc kết thúc hàm.',
            'khai báo tham số.',
            'in dữ liệu ra màn hình.',
            'bắt đầu vòng lặp.',
          ],
          correct: 0,
          explain: 'trả về giá trị hoặc kết thúc hàm.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác return?',
          a: [
            'in dữ liệu ra màn hình.',
            'bắt đầu vòng lặp.',
            'khai báo tham số.',
            'trả về giá trị hoặc kết thúc hàm.',
          ],
          correct: 3,
          explain: 'trả về giá trị hoặc kết thúc hàm.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với return?',
          a: [
            'khai báo tham số.',
            'in dữ liệu ra màn hình.',
            'trả về giá trị hoặc kết thúc hàm.',
            'bắt đầu vòng lặp.',
          ],
          correct: 2,
          explain: 'trả về giá trị hoặc kết thúc hàm.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về Tham số hàm?',
          a: [
            'là biến nhận dữ liệu truyền vào khi gọi hàm.',
            'là biến chỉ được dùng trong main.',
            'là tên thư viện.',
            'là lệnh kết thúc chương trình.',
          ],
          correct: 0,
          explain: 'là biến nhận dữ liệu truyền vào khi gọi hàm.',
        },
        {
          q: 'Khi học phần “Hàm”, cần hiểu Tham số hàm như thế nào?',
          a: [
            'là tên thư viện.',
            'là lệnh kết thúc chương trình.',
            'là biến chỉ được dùng trong main.',
            'là biến nhận dữ liệu truyền vào khi gọi hàm.',
          ],
          correct: 3,
          explain: 'là biến nhận dữ liệu truyền vào khi gọi hàm.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác Tham số hàm?',
          a: [
            'là biến chỉ được dùng trong main.',
            'là tên thư viện.',
            'là biến nhận dữ liệu truyền vào khi gọi hàm.',
            'là lệnh kết thúc chương trình.',
          ],
          correct: 2,
          explain: 'là biến nhận dữ liệu truyền vào khi gọi hàm.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với Tham số hàm?',
          a: [
            'là lệnh kết thúc chương trình.',
            'là biến nhận dữ liệu truyền vào khi gọi hàm.',
            'là biến chỉ được dùng trong main.',
            'là tên thư viện.',
          ],
          correct: 1,
          explain: 'là biến nhận dữ liệu truyền vào khi gọi hàm.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về Truyền tham trị?',
          a: [
            'hàm luôn thay đổi biến gốc.',
            'hàm nhận địa chỉ bắt buộc.',
            'không thể truyền số nguyên.',
            'hàm nhận bản sao giá trị của đối số.',
          ],
          correct: 3,
          explain: 'hàm nhận bản sao giá trị của đối số.',
        },
        {
          q: 'Khi học phần “Hàm”, cần hiểu Truyền tham trị như thế nào?',
          a: [
            'không thể truyền số nguyên.',
            'hàm luôn thay đổi biến gốc.',
            'hàm nhận bản sao giá trị của đối số.',
            'hàm nhận địa chỉ bắt buộc.',
          ],
          correct: 2,
          explain: 'hàm nhận bản sao giá trị của đối số.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác Truyền tham trị?',
          a: [
            'hàm nhận địa chỉ bắt buộc.',
            'hàm nhận bản sao giá trị của đối số.',
            'không thể truyền số nguyên.',
            'hàm luôn thay đổi biến gốc.',
          ],
          correct: 1,
          explain: 'hàm nhận bản sao giá trị của đối số.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với Truyền tham trị?',
          a: [
            'hàm nhận bản sao giá trị của đối số.',
            'hàm luôn thay đổi biến gốc.',
            'hàm nhận địa chỉ bắt buộc.',
            'không thể truyền số nguyên.',
          ],
          correct: 0,
          explain: 'hàm nhận bản sao giá trị của đối số.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về Nạp chồng hàm?',
          a: [
            'là xóa hàm cũ.',
            'là gọi hàm đệ quy.',
            'cho phép nhiều hàm cùng tên nhưng khác danh sách tham số.',
            'cho phép hai hàm cùng tên và cùng tham số trong một phạm vi.',
          ],
          correct: 2,
          explain: 'cho phép nhiều hàm cùng tên nhưng khác danh sách tham số.',
        },
        {
          q: 'Khi học phần “Hàm”, cần hiểu Nạp chồng hàm như thế nào?',
          a: [
            'cho phép hai hàm cùng tên và cùng tham số trong một phạm vi.',
            'cho phép nhiều hàm cùng tên nhưng khác danh sách tham số.',
            'là xóa hàm cũ.',
            'là gọi hàm đệ quy.',
          ],
          correct: 1,
          explain: 'cho phép nhiều hàm cùng tên nhưng khác danh sách tham số.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác Nạp chồng hàm?',
          a: [
            'cho phép nhiều hàm cùng tên nhưng khác danh sách tham số.',
            'là gọi hàm đệ quy.',
            'cho phép hai hàm cùng tên và cùng tham số trong một phạm vi.',
            'là xóa hàm cũ.',
          ],
          correct: 0,
          explain: 'cho phép nhiều hàm cùng tên nhưng khác danh sách tham số.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với Nạp chồng hàm?',
          a: [
            'cho phép hai hàm cùng tên và cùng tham số trong một phạm vi.',
            'là xóa hàm cũ.',
            'là gọi hàm đệ quy.',
            'cho phép nhiều hàm cùng tên nhưng khác danh sách tham số.',
          ],
          correct: 3,
          explain: 'cho phép nhiều hàm cùng tên nhưng khác danh sách tham số.',
        },
      ],
    },
    {
      topic: 'Con trỏ',
      questions: [
        {
          q: 'Trong C++, phát biểu nào đúng về &x?',
          a: [
            'xóa biến x.',
            'lấy địa chỉ của biến x.',
            'lấy giá trị tại địa chỉ x.',
            'khai báo tham chiếu bắt buộc.',
          ],
          correct: 1,
          explain: 'lấy địa chỉ của biến x.',
        },
        {
          q: 'Khi học phần “Con trỏ”, cần hiểu &x như thế nào?',
          a: [
            'lấy địa chỉ của biến x.',
            'khai báo tham chiếu bắt buộc.',
            'xóa biến x.',
            'lấy giá trị tại địa chỉ x.',
          ],
          correct: 0,
          explain: 'lấy địa chỉ của biến x.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác &x?',
          a: [
            'xóa biến x.',
            'lấy giá trị tại địa chỉ x.',
            'khai báo tham chiếu bắt buộc.',
            'lấy địa chỉ của biến x.',
          ],
          correct: 3,
          explain: 'lấy địa chỉ của biến x.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với &x?',
          a: [
            'khai báo tham chiếu bắt buộc.',
            'xóa biến x.',
            'lấy địa chỉ của biến x.',
            'lấy giá trị tại địa chỉ x.',
          ],
          correct: 2,
          explain: 'lấy địa chỉ của biến x.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về *p?',
          a: [
            'truy cập giá trị tại địa chỉ mà p trỏ tới.',
            'lấy địa chỉ của p.',
            'khai báo hàm.',
            'tăng p hai đơn vị.',
          ],
          correct: 0,
          explain: 'truy cập giá trị tại địa chỉ mà p trỏ tới.',
        },
        {
          q: 'Khi học phần “Con trỏ”, cần hiểu *p như thế nào?',
          a: [
            'khai báo hàm.',
            'tăng p hai đơn vị.',
            'lấy địa chỉ của p.',
            'truy cập giá trị tại địa chỉ mà p trỏ tới.',
          ],
          correct: 3,
          explain: 'truy cập giá trị tại địa chỉ mà p trỏ tới.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác *p?',
          a: [
            'lấy địa chỉ của p.',
            'khai báo hàm.',
            'truy cập giá trị tại địa chỉ mà p trỏ tới.',
            'tăng p hai đơn vị.',
          ],
          correct: 2,
          explain: 'truy cập giá trị tại địa chỉ mà p trỏ tới.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với *p?',
          a: [
            'tăng p hai đơn vị.',
            'truy cập giá trị tại địa chỉ mà p trỏ tới.',
            'lấy địa chỉ của p.',
            'khai báo hàm.',
          ],
          correct: 1,
          explain: 'truy cập giá trị tại địa chỉ mà p trỏ tới.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về int *p?',
          a: [
            'khai báo biến int thông thường.',
            'khai báo mảng ký tự.',
            'khai báo tham chiếu int.',
            'khai báo con trỏ trỏ tới int.',
          ],
          correct: 3,
          explain: 'khai báo con trỏ trỏ tới int.',
        },
        {
          q: 'Khi học phần “Con trỏ”, cần hiểu int *p như thế nào?',
          a: [
            'khai báo tham chiếu int.',
            'khai báo biến int thông thường.',
            'khai báo con trỏ trỏ tới int.',
            'khai báo mảng ký tự.',
          ],
          correct: 2,
          explain: 'khai báo con trỏ trỏ tới int.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác int *p?',
          a: [
            'khai báo mảng ký tự.',
            'khai báo con trỏ trỏ tới int.',
            'khai báo tham chiếu int.',
            'khai báo biến int thông thường.',
          ],
          correct: 1,
          explain: 'khai báo con trỏ trỏ tới int.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với int *p?',
          a: [
            'khai báo con trỏ trỏ tới int.',
            'khai báo biến int thông thường.',
            'khai báo mảng ký tự.',
            'khai báo tham chiếu int.',
          ],
          correct: 0,
          explain: 'khai báo con trỏ trỏ tới int.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về nullptr?',
          a: [
            'là giá trị số nguyên 1.',
            'là toán tử nhân.',
            'biểu diễn con trỏ không trỏ tới đối tượng nào.',
            'là địa chỉ của phần tử đầu tiên.',
          ],
          correct: 2,
          explain: 'biểu diễn con trỏ không trỏ tới đối tượng nào.',
        },
        {
          q: 'Khi học phần “Con trỏ”, cần hiểu nullptr như thế nào?',
          a: [
            'là địa chỉ của phần tử đầu tiên.',
            'biểu diễn con trỏ không trỏ tới đối tượng nào.',
            'là giá trị số nguyên 1.',
            'là toán tử nhân.',
          ],
          correct: 1,
          explain: 'biểu diễn con trỏ không trỏ tới đối tượng nào.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác nullptr?',
          a: [
            'biểu diễn con trỏ không trỏ tới đối tượng nào.',
            'là toán tử nhân.',
            'là địa chỉ của phần tử đầu tiên.',
            'là giá trị số nguyên 1.',
          ],
          correct: 0,
          explain: 'biểu diễn con trỏ không trỏ tới đối tượng nào.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với nullptr?',
          a: [
            'là địa chỉ của phần tử đầu tiên.',
            'là giá trị số nguyên 1.',
            'là toán tử nhân.',
            'biểu diễn con trỏ không trỏ tới đối tượng nào.',
          ],
          correct: 3,
          explain: 'biểu diễn con trỏ không trỏ tới đối tượng nào.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về p++?',
          a: [
            'giải phóng vùng nhớ.',
            'di chuyển con trỏ tới phần tử kế tiếp theo kiểu dữ liệu mà nó trỏ tới.',
            'tăng giá trị được trỏ tới lên 1.',
            'đặt con trỏ về nullptr.',
          ],
          correct: 1,
          explain:
            'di chuyển con trỏ tới phần tử kế tiếp theo kiểu dữ liệu mà nó trỏ tới.',
        },
        {
          q: 'Khi học phần “Con trỏ”, cần hiểu p++ như thế nào?',
          a: [
            'di chuyển con trỏ tới phần tử kế tiếp theo kiểu dữ liệu mà nó trỏ tới.',
            'đặt con trỏ về nullptr.',
            'giải phóng vùng nhớ.',
            'tăng giá trị được trỏ tới lên 1.',
          ],
          correct: 0,
          explain:
            'di chuyển con trỏ tới phần tử kế tiếp theo kiểu dữ liệu mà nó trỏ tới.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác p++?',
          a: [
            'giải phóng vùng nhớ.',
            'tăng giá trị được trỏ tới lên 1.',
            'đặt con trỏ về nullptr.',
            'di chuyển con trỏ tới phần tử kế tiếp theo kiểu dữ liệu mà nó trỏ tới.',
          ],
          correct: 3,
          explain:
            'di chuyển con trỏ tới phần tử kế tiếp theo kiểu dữ liệu mà nó trỏ tới.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với p++?',
          a: [
            'đặt con trỏ về nullptr.',
            'giải phóng vùng nhớ.',
            'di chuyển con trỏ tới phần tử kế tiếp theo kiểu dữ liệu mà nó trỏ tới.',
            'tăng giá trị được trỏ tới lên 1.',
          ],
          correct: 2,
          explain:
            'di chuyển con trỏ tới phần tử kế tiếp theo kiểu dữ liệu mà nó trỏ tới.',
        },
      ],
    },
    {
      topic: 'Chuỗi',
      questions: [
        {
          q: 'Trong C++, phát biểu nào đúng về string?',
          a: [
            'là kiểu chuỗi trong thư viện <string>.',
            'là kiểu số nguyên.',
            'là kiểu con trỏ bắt buộc.',
            'là kiểu logic.',
          ],
          correct: 0,
          explain: 'là kiểu chuỗi trong thư viện <string>.',
        },
        {
          q: 'Khi học phần “Chuỗi”, cần hiểu string như thế nào?',
          a: [
            'là kiểu con trỏ bắt buộc.',
            'là kiểu logic.',
            'là kiểu số nguyên.',
            'là kiểu chuỗi trong thư viện <string>.',
          ],
          correct: 3,
          explain: 'là kiểu chuỗi trong thư viện <string>.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác string?',
          a: [
            'là kiểu số nguyên.',
            'là kiểu con trỏ bắt buộc.',
            'là kiểu chuỗi trong thư viện <string>.',
            'là kiểu logic.',
          ],
          correct: 2,
          explain: 'là kiểu chuỗi trong thư viện <string>.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với string?',
          a: [
            'là kiểu logic.',
            'là kiểu chuỗi trong thư viện <string>.',
            'là kiểu số nguyên.',
            'là kiểu con trỏ bắt buộc.',
          ],
          correct: 1,
          explain: 'là kiểu chuỗi trong thư viện <string>.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về s.length()?',
          a: [
            'xóa chuỗi s.',
            'đảo ngược chuỗi s.',
            'trả về ký tự đầu.',
            'trả về độ dài chuỗi s.',
          ],
          correct: 3,
          explain: 'trả về độ dài chuỗi s.',
        },
        {
          q: 'Khi học phần “Chuỗi”, cần hiểu s.length() như thế nào?',
          a: [
            'trả về ký tự đầu.',
            'xóa chuỗi s.',
            'trả về độ dài chuỗi s.',
            'đảo ngược chuỗi s.',
          ],
          correct: 2,
          explain: 'trả về độ dài chuỗi s.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác s.length()?',
          a: [
            'đảo ngược chuỗi s.',
            'trả về độ dài chuỗi s.',
            'trả về ký tự đầu.',
            'xóa chuỗi s.',
          ],
          correct: 1,
          explain: 'trả về độ dài chuỗi s.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với s.length()?',
          a: [
            'trả về độ dài chuỗi s.',
            'xóa chuỗi s.',
            'đảo ngược chuỗi s.',
            'trả về ký tự đầu.',
          ],
          correct: 0,
          explain: 'trả về độ dài chuỗi s.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về s[0]?',
          a: [
            'trả về độ dài chuỗi.',
            'xóa ký tự đầu.',
            'truy cập ký tự đầu tiên của chuỗi s không rỗng.',
            'truy cập ký tự cuối cùng.',
          ],
          correct: 2,
          explain: 'truy cập ký tự đầu tiên của chuỗi s không rỗng.',
        },
        {
          q: 'Khi học phần “Chuỗi”, cần hiểu s[0] như thế nào?',
          a: [
            'truy cập ký tự cuối cùng.',
            'truy cập ký tự đầu tiên của chuỗi s không rỗng.',
            'trả về độ dài chuỗi.',
            'xóa ký tự đầu.',
          ],
          correct: 1,
          explain: 'truy cập ký tự đầu tiên của chuỗi s không rỗng.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác s[0]?',
          a: [
            'truy cập ký tự đầu tiên của chuỗi s không rỗng.',
            'xóa ký tự đầu.',
            'truy cập ký tự cuối cùng.',
            'trả về độ dài chuỗi.',
          ],
          correct: 0,
          explain: 'truy cập ký tự đầu tiên của chuỗi s không rỗng.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với s[0]?',
          a: [
            'truy cập ký tự cuối cùng.',
            'trả về độ dài chuỗi.',
            'xóa ký tự đầu.',
            'truy cập ký tự đầu tiên của chuỗi s không rỗng.',
          ],
          correct: 3,
          explain: 'truy cập ký tự đầu tiên của chuỗi s không rỗng.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về getline(cin, s)?',
          a: [
            'in chuỗi ra màn hình.',
            'đọc cả dòng, bao gồm khoảng trắng.',
            'chỉ đọc một ký tự.',
            'đọc một số nguyên.',
          ],
          correct: 1,
          explain: 'đọc cả dòng, bao gồm khoảng trắng.',
        },
        {
          q: 'Khi học phần “Chuỗi”, cần hiểu getline(cin, s) như thế nào?',
          a: [
            'đọc cả dòng, bao gồm khoảng trắng.',
            'đọc một số nguyên.',
            'in chuỗi ra màn hình.',
            'chỉ đọc một ký tự.',
          ],
          correct: 0,
          explain: 'đọc cả dòng, bao gồm khoảng trắng.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác getline(cin, s)?',
          a: [
            'in chuỗi ra màn hình.',
            'chỉ đọc một ký tự.',
            'đọc một số nguyên.',
            'đọc cả dòng, bao gồm khoảng trắng.',
          ],
          correct: 3,
          explain: 'đọc cả dòng, bao gồm khoảng trắng.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với getline(cin, s)?',
          a: [
            'đọc một số nguyên.',
            'in chuỗi ra màn hình.',
            'đọc cả dòng, bao gồm khoảng trắng.',
            'chỉ đọc một ký tự.',
          ],
          correct: 2,
          explain: 'đọc cả dòng, bao gồm khoảng trắng.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về s + t?',
          a: [
            'nối hai chuỗi trong trường hợp phù hợp.',
            'so sánh hai chuỗi.',
            'xóa chuỗi t.',
            'chia chuỗi thành ký tự.',
          ],
          correct: 0,
          explain: 'nối hai chuỗi trong trường hợp phù hợp.',
        },
        {
          q: 'Khi học phần “Chuỗi”, cần hiểu s + t như thế nào?',
          a: [
            'xóa chuỗi t.',
            'chia chuỗi thành ký tự.',
            'so sánh hai chuỗi.',
            'nối hai chuỗi trong trường hợp phù hợp.',
          ],
          correct: 3,
          explain: 'nối hai chuỗi trong trường hợp phù hợp.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác s + t?',
          a: [
            'so sánh hai chuỗi.',
            'xóa chuỗi t.',
            'nối hai chuỗi trong trường hợp phù hợp.',
            'chia chuỗi thành ký tự.',
          ],
          correct: 2,
          explain: 'nối hai chuỗi trong trường hợp phù hợp.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với s + t?',
          a: [
            'chia chuỗi thành ký tự.',
            'nối hai chuỗi trong trường hợp phù hợp.',
            'so sánh hai chuỗi.',
            'xóa chuỗi t.',
          ],
          correct: 1,
          explain: 'nối hai chuỗi trong trường hợp phù hợp.',
        },
      ],
    },
    {
      topic: 'Struct',
      questions: [
        {
          q: 'Trong C++, phát biểu nào đúng về struct?',
          a: [
            'khai báo vòng lặp.',
            'khai báo hàm ảo.',
            'nạp thư viện nhập xuất.',
            'định nghĩa kiểu dữ liệu do người dùng tạo, gồm các thành viên.',
          ],
          correct: 3,
          explain: 'định nghĩa kiểu dữ liệu do người dùng tạo, gồm các thành viên.',
        },
        {
          q: 'Khi học phần “Struct”, cần hiểu struct như thế nào?',
          a: [
            'nạp thư viện nhập xuất.',
            'khai báo vòng lặp.',
            'định nghĩa kiểu dữ liệu do người dùng tạo, gồm các thành viên.',
            'khai báo hàm ảo.',
          ],
          correct: 2,
          explain: 'định nghĩa kiểu dữ liệu do người dùng tạo, gồm các thành viên.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác struct?',
          a: [
            'khai báo hàm ảo.',
            'định nghĩa kiểu dữ liệu do người dùng tạo, gồm các thành viên.',
            'nạp thư viện nhập xuất.',
            'khai báo vòng lặp.',
          ],
          correct: 1,
          explain: 'định nghĩa kiểu dữ liệu do người dùng tạo, gồm các thành viên.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với struct?',
          a: [
            'định nghĩa kiểu dữ liệu do người dùng tạo, gồm các thành viên.',
            'khai báo vòng lặp.',
            'khai báo hàm ảo.',
            'nạp thư viện nhập xuất.',
          ],
          correct: 0,
          explain: 'định nghĩa kiểu dữ liệu do người dùng tạo, gồm các thành viên.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về SinhVien sv;?',
          a: [
            'xóa kiểu SinhVien.',
            'khai báo mảng ảo.',
            'khai báo một biến sv thuộc kiểu SinhVien đã định nghĩa.',
            'gọi hàm SinhVien.',
          ],
          correct: 2,
          explain: 'khai báo một biến sv thuộc kiểu SinhVien đã định nghĩa.',
        },
        {
          q: 'Khi học phần “Struct”, cần hiểu SinhVien sv; như thế nào?',
          a: [
            'gọi hàm SinhVien.',
            'khai báo một biến sv thuộc kiểu SinhVien đã định nghĩa.',
            'xóa kiểu SinhVien.',
            'khai báo mảng ảo.',
          ],
          correct: 1,
          explain: 'khai báo một biến sv thuộc kiểu SinhVien đã định nghĩa.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác SinhVien sv;?',
          a: [
            'khai báo một biến sv thuộc kiểu SinhVien đã định nghĩa.',
            'khai báo mảng ảo.',
            'gọi hàm SinhVien.',
            'xóa kiểu SinhVien.',
          ],
          correct: 0,
          explain: 'khai báo một biến sv thuộc kiểu SinhVien đã định nghĩa.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với SinhVien sv;?',
          a: [
            'gọi hàm SinhVien.',
            'xóa kiểu SinhVien.',
            'khai báo mảng ảo.',
            'khai báo một biến sv thuộc kiểu SinhVien đã định nghĩa.',
          ],
          correct: 3,
          explain: 'khai báo một biến sv thuộc kiểu SinhVien đã định nghĩa.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về sv.ten?',
          a: [
            'lấy địa chỉ sv.',
            'truy cập thành viên ten của biến cấu trúc sv.',
            'truy cập phần tử thứ ten.',
            'gọi hàm ten toàn cục.',
          ],
          correct: 1,
          explain: 'truy cập thành viên ten của biến cấu trúc sv.',
        },
        {
          q: 'Khi học phần “Struct”, cần hiểu sv.ten như thế nào?',
          a: [
            'truy cập thành viên ten của biến cấu trúc sv.',
            'gọi hàm ten toàn cục.',
            'lấy địa chỉ sv.',
            'truy cập phần tử thứ ten.',
          ],
          correct: 0,
          explain: 'truy cập thành viên ten của biến cấu trúc sv.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác sv.ten?',
          a: [
            'lấy địa chỉ sv.',
            'truy cập phần tử thứ ten.',
            'gọi hàm ten toàn cục.',
            'truy cập thành viên ten của biến cấu trúc sv.',
          ],
          correct: 3,
          explain: 'truy cập thành viên ten của biến cấu trúc sv.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với sv.ten?',
          a: [
            'gọi hàm ten toàn cục.',
            'lấy địa chỉ sv.',
            'truy cập thành viên ten của biến cấu trúc sv.',
            'truy cập phần tử thứ ten.',
          ],
          correct: 2,
          explain: 'truy cập thành viên ten của biến cấu trúc sv.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về Dấu chấm .?',
          a: [
            'truy cập thành viên của một đối tượng cấu trúc thông thường.',
            'giải tham chiếu con trỏ.',
            'lấy địa chỉ biến.',
            'khai báo cấu trúc.',
          ],
          correct: 0,
          explain: 'truy cập thành viên của một đối tượng cấu trúc thông thường.',
        },
        {
          q: 'Khi học phần “Struct”, cần hiểu Dấu chấm . như thế nào?',
          a: [
            'lấy địa chỉ biến.',
            'khai báo cấu trúc.',
            'giải tham chiếu con trỏ.',
            'truy cập thành viên của một đối tượng cấu trúc thông thường.',
          ],
          correct: 3,
          explain: 'truy cập thành viên của một đối tượng cấu trúc thông thường.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác Dấu chấm .?',
          a: [
            'giải tham chiếu con trỏ.',
            'lấy địa chỉ biến.',
            'truy cập thành viên của một đối tượng cấu trúc thông thường.',
            'khai báo cấu trúc.',
          ],
          correct: 2,
          explain: 'truy cập thành viên của một đối tượng cấu trúc thông thường.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với Dấu chấm .?',
          a: [
            'khai báo cấu trúc.',
            'truy cập thành viên của một đối tượng cấu trúc thông thường.',
            'giải tham chiếu con trỏ.',
            'lấy địa chỉ biến.',
          ],
          correct: 1,
          explain: 'truy cập thành viên của một đối tượng cấu trúc thông thường.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về struct trong C++?',
          a: [
            'các thành viên mặc định private.',
            'không thể có hàm thành viên.',
            'không thể tạo biến.',
            'các thành viên mặc định có quyền truy cập public.',
          ],
          correct: 3,
          explain: 'các thành viên mặc định có quyền truy cập public.',
        },
        {
          q: 'Khi học phần “Struct”, cần hiểu struct trong C++ như thế nào?',
          a: [
            'không thể tạo biến.',
            'các thành viên mặc định private.',
            'các thành viên mặc định có quyền truy cập public.',
            'không thể có hàm thành viên.',
          ],
          correct: 2,
          explain: 'các thành viên mặc định có quyền truy cập public.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác struct trong C++?',
          a: [
            'không thể có hàm thành viên.',
            'các thành viên mặc định có quyền truy cập public.',
            'không thể tạo biến.',
            'các thành viên mặc định private.',
          ],
          correct: 1,
          explain: 'các thành viên mặc định có quyền truy cập public.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với struct trong C++?',
          a: [
            'các thành viên mặc định có quyền truy cập public.',
            'các thành viên mặc định private.',
            'không thể có hàm thành viên.',
            'không thể tạo biến.',
          ],
          correct: 0,
          explain: 'các thành viên mặc định có quyền truy cập public.',
        },
      ],
    },
    {
      topic: 'Class và OOP',
      questions: [
        {
          q: 'Trong C++, phát biểu nào đúng về class?',
          a: [
            'dùng để nhập chuỗi.',
            'dùng để khai báo hằng.',
            'dùng để định nghĩa lớp trong C++.',
            'dùng để tạo vòng lặp.',
          ],
          correct: 2,
          explain: 'dùng để định nghĩa lớp trong C++.',
        },
        {
          q: 'Khi học phần “Class và OOP”, cần hiểu class như thế nào?',
          a: [
            'dùng để tạo vòng lặp.',
            'dùng để định nghĩa lớp trong C++.',
            'dùng để nhập chuỗi.',
            'dùng để khai báo hằng.',
          ],
          correct: 1,
          explain: 'dùng để định nghĩa lớp trong C++.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác class?',
          a: [
            'dùng để định nghĩa lớp trong C++.',
            'dùng để khai báo hằng.',
            'dùng để tạo vòng lặp.',
            'dùng để nhập chuỗi.',
          ],
          correct: 0,
          explain: 'dùng để định nghĩa lớp trong C++.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với class?',
          a: [
            'dùng để tạo vòng lặp.',
            'dùng để nhập chuỗi.',
            'dùng để khai báo hằng.',
            'dùng để định nghĩa lớp trong C++.',
          ],
          correct: 3,
          explain: 'dùng để định nghĩa lớp trong C++.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về private?',
          a: [
            'xóa dữ liệu thành viên.',
            'giới hạn truy cập thành viên từ bên ngoài lớp.',
            'cho phép mọi nơi truy cập.',
            'làm thành viên tĩnh.',
          ],
          correct: 1,
          explain: 'giới hạn truy cập thành viên từ bên ngoài lớp.',
        },
        {
          q: 'Khi học phần “Class và OOP”, cần hiểu private như thế nào?',
          a: [
            'giới hạn truy cập thành viên từ bên ngoài lớp.',
            'làm thành viên tĩnh.',
            'xóa dữ liệu thành viên.',
            'cho phép mọi nơi truy cập.',
          ],
          correct: 0,
          explain: 'giới hạn truy cập thành viên từ bên ngoài lớp.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác private?',
          a: [
            'xóa dữ liệu thành viên.',
            'cho phép mọi nơi truy cập.',
            'làm thành viên tĩnh.',
            'giới hạn truy cập thành viên từ bên ngoài lớp.',
          ],
          correct: 3,
          explain: 'giới hạn truy cập thành viên từ bên ngoài lớp.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với private?',
          a: [
            'làm thành viên tĩnh.',
            'xóa dữ liệu thành viên.',
            'giới hạn truy cập thành viên từ bên ngoài lớp.',
            'cho phép mọi nơi truy cập.',
          ],
          correct: 2,
          explain: 'giới hạn truy cập thành viên từ bên ngoài lớp.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về public?',
          a: [
            'cho phép truy cập thành viên từ bên ngoài theo phạm vi hợp lệ.',
            'cấm truy cập từ main.',
            'chỉ dùng cho biến toàn cục.',
            'tự động tạo đối tượng.',
          ],
          correct: 0,
          explain: 'cho phép truy cập thành viên từ bên ngoài theo phạm vi hợp lệ.',
        },
        {
          q: 'Khi học phần “Class và OOP”, cần hiểu public như thế nào?',
          a: [
            'chỉ dùng cho biến toàn cục.',
            'tự động tạo đối tượng.',
            'cấm truy cập từ main.',
            'cho phép truy cập thành viên từ bên ngoài theo phạm vi hợp lệ.',
          ],
          correct: 3,
          explain: 'cho phép truy cập thành viên từ bên ngoài theo phạm vi hợp lệ.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác public?',
          a: [
            'cấm truy cập từ main.',
            'chỉ dùng cho biến toàn cục.',
            'cho phép truy cập thành viên từ bên ngoài theo phạm vi hợp lệ.',
            'tự động tạo đối tượng.',
          ],
          correct: 2,
          explain: 'cho phép truy cập thành viên từ bên ngoài theo phạm vi hợp lệ.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với public?',
          a: [
            'tự động tạo đối tượng.',
            'cho phép truy cập thành viên từ bên ngoài theo phạm vi hợp lệ.',
            'cấm truy cập từ main.',
            'chỉ dùng cho biến toàn cục.',
          ],
          correct: 1,
          explain: 'cho phép truy cập thành viên từ bên ngoài theo phạm vi hợp lệ.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về Constructor?',
          a: [
            'là hàm hủy đối tượng.',
            'là toán tử so sánh.',
            'là tên khác của main.',
            'là hàm đặc biệt được gọi khi đối tượng được tạo.',
          ],
          correct: 3,
          explain: 'là hàm đặc biệt được gọi khi đối tượng được tạo.',
        },
        {
          q: 'Khi học phần “Class và OOP”, cần hiểu Constructor như thế nào?',
          a: [
            'là tên khác của main.',
            'là hàm hủy đối tượng.',
            'là hàm đặc biệt được gọi khi đối tượng được tạo.',
            'là toán tử so sánh.',
          ],
          correct: 2,
          explain: 'là hàm đặc biệt được gọi khi đối tượng được tạo.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác Constructor?',
          a: [
            'là toán tử so sánh.',
            'là hàm đặc biệt được gọi khi đối tượng được tạo.',
            'là tên khác của main.',
            'là hàm hủy đối tượng.',
          ],
          correct: 1,
          explain: 'là hàm đặc biệt được gọi khi đối tượng được tạo.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với Constructor?',
          a: [
            'là hàm đặc biệt được gọi khi đối tượng được tạo.',
            'là hàm hủy đối tượng.',
            'là toán tử so sánh.',
            'là tên khác của main.',
          ],
          correct: 0,
          explain: 'là hàm đặc biệt được gọi khi đối tượng được tạo.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về Đóng gói?',
          a: [
            'chỉ dùng con trỏ.',
            'là sắp xếp mảng.',
            'gom dữ liệu và hàm liên quan, kiểm soát truy cập qua giao diện lớp.',
            'đưa mọi dữ liệu thành public.',
          ],
          correct: 2,
          explain: 'gom dữ liệu và hàm liên quan, kiểm soát truy cập qua giao diện lớp.',
        },
        {
          q: 'Khi học phần “Class và OOP”, cần hiểu Đóng gói như thế nào?',
          a: [
            'đưa mọi dữ liệu thành public.',
            'gom dữ liệu và hàm liên quan, kiểm soát truy cập qua giao diện lớp.',
            'chỉ dùng con trỏ.',
            'là sắp xếp mảng.',
          ],
          correct: 1,
          explain: 'gom dữ liệu và hàm liên quan, kiểm soát truy cập qua giao diện lớp.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác Đóng gói?',
          a: [
            'gom dữ liệu và hàm liên quan, kiểm soát truy cập qua giao diện lớp.',
            'là sắp xếp mảng.',
            'đưa mọi dữ liệu thành public.',
            'chỉ dùng con trỏ.',
          ],
          correct: 0,
          explain: 'gom dữ liệu và hàm liên quan, kiểm soát truy cập qua giao diện lớp.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với Đóng gói?',
          a: [
            'đưa mọi dữ liệu thành public.',
            'chỉ dùng con trỏ.',
            'là sắp xếp mảng.',
            'gom dữ liệu và hàm liên quan, kiểm soát truy cập qua giao diện lớp.',
          ],
          correct: 3,
          explain: 'gom dữ liệu và hàm liên quan, kiểm soát truy cập qua giao diện lớp.',
        },
      ],
    },
    {
      topic: 'Vector',
      questions: [
        {
          q: 'Trong C++, phát biểu nào đúng về vector<int>?',
          a: [
            'là kiểu số thực.',
            'là vector lưu các phần tử kiểu int.',
            'là mảng hai chiều cố định.',
            'là con trỏ ký tự.',
          ],
          correct: 1,
          explain: 'là vector lưu các phần tử kiểu int.',
        },
        {
          q: 'Khi học phần “Vector”, cần hiểu vector<int> như thế nào?',
          a: [
            'là vector lưu các phần tử kiểu int.',
            'là con trỏ ký tự.',
            'là kiểu số thực.',
            'là mảng hai chiều cố định.',
          ],
          correct: 0,
          explain: 'là vector lưu các phần tử kiểu int.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác vector<int>?',
          a: [
            'là kiểu số thực.',
            'là mảng hai chiều cố định.',
            'là con trỏ ký tự.',
            'là vector lưu các phần tử kiểu int.',
          ],
          correct: 3,
          explain: 'là vector lưu các phần tử kiểu int.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với vector<int>?',
          a: [
            'là con trỏ ký tự.',
            'là kiểu số thực.',
            'là vector lưu các phần tử kiểu int.',
            'là mảng hai chiều cố định.',
          ],
          correct: 2,
          explain: 'là vector lưu các phần tử kiểu int.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về v.push_back(x)?',
          a: [
            'thêm x vào cuối vector v.',
            'xóa phần tử cuối.',
            'xóa toàn bộ vector.',
            'sắp xếp vector.',
          ],
          correct: 0,
          explain: 'thêm x vào cuối vector v.',
        },
        {
          q: 'Khi học phần “Vector”, cần hiểu v.push_back(x) như thế nào?',
          a: [
            'xóa toàn bộ vector.',
            'sắp xếp vector.',
            'xóa phần tử cuối.',
            'thêm x vào cuối vector v.',
          ],
          correct: 3,
          explain: 'thêm x vào cuối vector v.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác v.push_back(x)?',
          a: [
            'xóa phần tử cuối.',
            'xóa toàn bộ vector.',
            'thêm x vào cuối vector v.',
            'sắp xếp vector.',
          ],
          correct: 2,
          explain: 'thêm x vào cuối vector v.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với v.push_back(x)?',
          a: [
            'sắp xếp vector.',
            'thêm x vào cuối vector v.',
            'xóa phần tử cuối.',
            'xóa toàn bộ vector.',
          ],
          correct: 1,
          explain: 'thêm x vào cuối vector v.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về v.size()?',
          a: [
            'trả về dung lượng bộ nhớ luôn chính xác bằng số phần tử.',
            'trả về phần tử cuối.',
            'xóa vector.',
            'trả về số lượng phần tử hiện có.',
          ],
          correct: 3,
          explain: 'trả về số lượng phần tử hiện có.',
        },
        {
          q: 'Khi học phần “Vector”, cần hiểu v.size() như thế nào?',
          a: [
            'xóa vector.',
            'trả về dung lượng bộ nhớ luôn chính xác bằng số phần tử.',
            'trả về số lượng phần tử hiện có.',
            'trả về phần tử cuối.',
          ],
          correct: 2,
          explain: 'trả về số lượng phần tử hiện có.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác v.size()?',
          a: [
            'trả về phần tử cuối.',
            'trả về số lượng phần tử hiện có.',
            'xóa vector.',
            'trả về dung lượng bộ nhớ luôn chính xác bằng số phần tử.',
          ],
          correct: 1,
          explain: 'trả về số lượng phần tử hiện có.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với v.size()?',
          a: [
            'trả về số lượng phần tử hiện có.',
            'trả về dung lượng bộ nhớ luôn chính xác bằng số phần tử.',
            'trả về phần tử cuối.',
            'xóa vector.',
          ],
          correct: 0,
          explain: 'trả về số lượng phần tử hiện có.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về v.pop_back()?',
          a: [
            'xóa phần tử đầu.',
            'đảo vector.',
            'loại bỏ phần tử cuối của vector không rỗng.',
            'thêm phần tử cuối.',
          ],
          correct: 2,
          explain: 'loại bỏ phần tử cuối của vector không rỗng.',
        },
        {
          q: 'Khi học phần “Vector”, cần hiểu v.pop_back() như thế nào?',
          a: [
            'thêm phần tử cuối.',
            'loại bỏ phần tử cuối của vector không rỗng.',
            'xóa phần tử đầu.',
            'đảo vector.',
          ],
          correct: 1,
          explain: 'loại bỏ phần tử cuối của vector không rỗng.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác v.pop_back()?',
          a: [
            'loại bỏ phần tử cuối của vector không rỗng.',
            'đảo vector.',
            'thêm phần tử cuối.',
            'xóa phần tử đầu.',
          ],
          correct: 0,
          explain: 'loại bỏ phần tử cuối của vector không rỗng.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với v.pop_back()?',
          a: [
            'thêm phần tử cuối.',
            'xóa phần tử đầu.',
            'đảo vector.',
            'loại bỏ phần tử cuối của vector không rỗng.',
          ],
          correct: 3,
          explain: 'loại bỏ phần tử cuối của vector không rỗng.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về v[i]?',
          a: [
            'giải phóng toàn bộ vector.',
            'truy cập phần tử ở chỉ số i.',
            'trả về số phần tử.',
            'thêm phần tử mới.',
          ],
          correct: 1,
          explain: 'truy cập phần tử ở chỉ số i.',
        },
        {
          q: 'Khi học phần “Vector”, cần hiểu v[i] như thế nào?',
          a: [
            'truy cập phần tử ở chỉ số i.',
            'thêm phần tử mới.',
            'giải phóng toàn bộ vector.',
            'trả về số phần tử.',
          ],
          correct: 0,
          explain: 'truy cập phần tử ở chỉ số i.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác v[i]?',
          a: [
            'giải phóng toàn bộ vector.',
            'trả về số phần tử.',
            'thêm phần tử mới.',
            'truy cập phần tử ở chỉ số i.',
          ],
          correct: 3,
          explain: 'truy cập phần tử ở chỉ số i.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với v[i]?',
          a: [
            'thêm phần tử mới.',
            'giải phóng toàn bộ vector.',
            'truy cập phần tử ở chỉ số i.',
            'trả về số phần tử.',
          ],
          correct: 2,
          explain: 'truy cập phần tử ở chỉ số i.',
        },
      ],
    },
  ];
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = '../css/henry-quiz.css';
  document.head.appendChild(style);
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  let setIndex = -1,
    questionIndex = 0,
    playerHP = 5,
    bossHP = 100,
    correctCount = 0,
    locked = false;
  const bosses = [
    'HenryTC – Kẻ Gác Cổng',
    'HenryTC – Chiến Binh Bóng Tối',
    'HenryTC – Trùm Cuối',
  ];
  const bossFor = (i) => bosses[i % bosses.length];
  const shuffled = (arr) => [...arr].sort(() => Math.random() - 0.5);
  function renderHome() {
    main.innerHTML = /* HTML */ `<section class="quiz-hero">
        <span class="quiz-kicker">CODESKILL C++ • BOSS CHALLENGE</span>
        <h2>Đấu trường kiến thức</h2>
        <p>Chọn một chủ đề, trả lời 20 câu hỏi và đánh bại HenryTC.</p>
        <div class="quiz-rules">
          <span>20 câu / bài</span><span>4 lựa chọn A–D</span
          ><span>Đúng: boss mất 5 HP</span><span>Sai: bạn mất 1 HP</span>
        </div>
      </section>
      <section class="quiz-grid">
        ${quizSets.map((s, i) => /* HTML */ `<button class="quiz-topic" data-topic="${i}"><span class="topic-number">BÀI ${String(i + 1).padStart(2, '0')}</span><strong>${esc(s.topic)}</strong><span>20 câu hỏi • Boss HenryTC</span><b>Vào trận →</b></button>`).join('')}
      </section>`;
    main
      .querySelectorAll('[data-topic]')
      .forEach((b) => b.addEventListener('click', () => start(Number(b.dataset.topic))));
  }
  function start(i) {
    setIndex = i;
    questionIndex = 0;
    playerHP = 5;
    bossHP = 100;
    correctCount = 0;
    locked = false;
    renderQuestion();
  }
  function renderQuestion() {
    locked = false;
    const set = quizSets[setIndex],
      q = set.questions[questionIndex];
    main.innerHTML = /* HTML */ `<section class="battle-head">
        <button class="quiz-back" id="back">← Danh sách bài</button
        ><span>BÀI ${setIndex + 1} / 12</span><span>CÂU ${questionIndex + 1} / 20</span>
      </section>
      <section class="arena">
        <div class="fighter boss">
          <div class="fighter-avatar boss-avatar" id="bossAvatar">👾</div>
          <div>
            <strong>${bossFor(setIndex)}</strong><small>TRÙM • ${esc(set.topic)}</small>
          </div>
        </div>
        <div class="hp-block">
          <div class="hp-label"><span>HP BOSS</span><b>${bossHP} / 100</b></div>
          <div class="hp-track">
            <div class="hp-fill boss-fill" style="width:${bossHP}%"></div>
          </div>
        </div>
        <div class="fighter player">
          <div class="fighter-avatar player-avatar" id="playerAvatar">🧑‍💻</div>
          <div><strong>Bạn</strong><small>NGƯỜI THỬ THÁCH</small></div>
        </div>
        <div class="hp-block">
          <div class="hp-label"><span>HP CỦA BẠN</span><b>${playerHP} / 5</b></div>
          <div class="hp-track">
            <div class="hp-fill player-fill" style="width:${playerHP * 20}%"></div>
          </div>
        </div>
      </section>
      <section class="question-card">
        <div class="question-meta">KIẾN THỨC C++${setIndex < 6 ? ' • ' + (questionIndex < 7 ? 'DỄ' : questionIndex < 14 ? 'TRUNG BÌNH' : 'KHÓ') : ''} <span>+5 sát thương khi đúng</span></div>
        <h2>${esc(q.q)}</h2>
        ${q.code ? `<pre style="text-align:left;overflow-x:auto;padding:14px;border-radius:8px;background:#1e1e2e;color:#f5f5f5;font:15px/1.5 Consolas,monospace">${esc(q.code)}</pre>` : ''}
        <div class="answer-grid">
          ${q.a.map((a, i) => /* HTML */ `<button class="answer" data-answer="${i}" style="--i:${i}"><b>${String.fromCharCode(65 + i)}.</b><span>${esc(a)}</span></button>`).join('')}
        </div>
        <div id="feedback" class="quiz-feedback" aria-live="polite"></div>
        <button id="next" class="quiz-next" disabled>
          ${questionIndex === 19 ? 'Tổng kết trận đấu' : 'Câu tiếp theo →'}
        </button>
      </section>`;
    main.querySelector('#back').onclick = renderHome;
    main
      .querySelectorAll('[data-answer]')
      .forEach((b) => (b.onclick = () => answer(Number(b.dataset.answer))));
    main.querySelector('#next').onclick = () => {
      if (questionIndex < 19) {
        questionIndex++;
        renderQuestion();
      } else finish();
    };
  }
  function answer(choice) {
    if (locked) return;
    locked = true;
    const q = quizSets[setIndex].questions[questionIndex],
      good = choice === q.correct;
    const feedback = main.querySelector('#feedback'),
      boss = main.querySelector('#bossAvatar'),
      player = main.querySelector('#playerAvatar');
    main.querySelectorAll('[data-answer]').forEach((b, i) => {
      b.disabled = true;
      if (i === q.correct) b.classList.add('correct');
      if (i === choice && !good) b.classList.add('incorrect');
    });
    if (good) {
      bossHP = Math.max(0, bossHP - 5);
      correctCount++;
      boss.classList.add('hit');
      feedback.innerHTML = /* HTML */ `<strong class="good-text"
          >Đòn đánh trúng! -5 HP boss</strong
        ><span>${esc(q.explain)}</span>`;
    } else {
      playerHP = Math.max(0, playerHP - 1);
      player.classList.add('hurt');
      feedback.innerHTML = /* HTML */ `<strong class="bad-text"
          >Bạn bị phản đòn! -1 HP</strong
        ><span
          >Đáp án đúng: ${String.fromCharCode(65 + q.correct)}. ${esc(q.explain)}</span
        >`;
    }
    floatText(good ? boss : player, good ? '-5 HP' : '-1 HP');
    main.querySelector('.boss-fill').style.width = bossHP + '%';
    main.querySelector('.player-fill').style.width = playerHP * 20 + '%';
    main.querySelector('.hp-block b').textContent = bossHP + ' / 100';
    main.querySelectorAll('.hp-block b')[1].textContent = playerHP + ' / 5';
    main.querySelector('#next').disabled = false;
    if (playerHP <= 0) {
      main.querySelector('#next').textContent = 'Xem kết quả';
      main.querySelector('#next').onclick = finish;
    }
    if (bossHP <= 0) {
      main.querySelector('#next').textContent = 'Hoàn thành trận đấu';
      main.querySelector('#next').onclick = finish;
    }
  }
  function floatText(target, text) {
    const el = document.createElement('span');
    el.className = 'damage';
    el.textContent = text;
    target.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }
  function confetti(card) {
    const colors = ['#253a6b', '#27845d', '#a33b62', '#e0a100'];
    for (let i = 0; i < 40; i++) {
      const c = document.createElement('i');
      c.className = 'confetti';
      c.style.cssText = `left:${Math.random() * 100}%;background:${colors[i % 4]};animation-delay:${Math.random() * 0.6}s`;
      card.appendChild(c);
    }
  }
  function finish() {
    const passed = bossHP <= 20 && playerHP > 0;
    main.innerHTML = /* HTML */ `<section
      class="result-card ${passed ? 'victory' : 'defeat'}"
    >
      <div class="result-icon">${passed ? '🏆' : '💥'}</div>
      <span class="quiz-kicker">KẾT QUẢ ĐỐI ĐẦU</span>
      <h2>${passed ? 'Chiến thắng HenryTC!' : 'Chưa vượt qua được HenryTC'}</h2>
      <p>
        ${passed ? 'Bạn đã hạ boss đến mức HP yêu cầu. Xuất sắc!' : 'Boss còn trên 20% HP hoặc HP của bạn đã cạn. Hãy ôn lại kiến thức và thử lại bài này.'}
      </p>
      <div class="result-stats">
        <div><b>${correctCount}/20</b><span>Câu đúng</span></div>
        <div><b>${bossHP}%</b><span>HP boss còn</span></div>
        <div><b>${playerHP}/5</b><span>HP của bạn</span></div>
      </div>
      <p class="result-note">Điều kiện qua bài: boss còn tối đa 20% HP và bạn còn HP.</p>
      <button id="retry" class="quiz-next">↻ Làm lại bài</button
      ><button id="home" class="quiz-back">Về danh sách bài</button>
    </section>`;
    Ach.quiz({
      topic: setIndex,
      correct: correctCount,
      wrong: 5 - playerHP,
      hp: playerHP,
      passed,
    });
    if (passed) confetti(main.querySelector('.result-card'));
    main.querySelector('#retry').onclick = () => start(setIndex);
    main.querySelector('#home').onclick = renderHome;
  }
  renderHome();
});
