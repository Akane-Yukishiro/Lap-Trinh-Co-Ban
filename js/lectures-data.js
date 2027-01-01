const LecturesData = [
  {
    id: 1,
    title: 'Cấu trúc chương trình',
    description: 'Nắm khung chương trình C++, hàm main và lệnh xuất.',
    theory: [
      'Mọi chương trình C++ bắt đầu từ hàm main. Dòng #include đưa thư viện vào chương trình.',
      'using namespace std giúp dùng cout, cin mà không cần tiền tố std::. Câu lệnh kết thúc bằng dấu ;.',
      'return 0; báo hiệu chương trình kết thúc bình thường.',
    ],
    code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Xin chao C++!" << endl;\n    return 0;\n}',
  },
  {
    id: 2,
    title: 'Biến và kiểu dữ liệu',
    description: 'Khai báo biến, kiểu số, ký tự và nhập/xuất dữ liệu.',
    theory: [
      'Biến là vùng nhớ có tên để lưu dữ liệu. Kiểu dữ liệu quyết định giá trị và kích thước lưu trữ.',
      'int lưu số nguyên, double lưu số thực, char lưu ký tự, bool lưu true/false.',
      'cin >> biến nhập dữ liệu; cout << biến xuất dữ liệu.',
    ],
    code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int tuoi;\n    cout << "Nhap tuoi: "; cin >> tuoi;\n    cout << "Tuoi cua ban: " << tuoi << endl;\n    return 0;\n}',
  },
  {
    id: 3,
    title: 'Toán tử',
    description: 'Phép tính số học, chia lấy dư và biểu thức logic.',
    theory: [
      'Toán tử số học gồm +, -, *, / và %. Chia hai số nguyên sẽ cho phần nguyên.',
      'Toán tử so sánh ==, !=, >, <, >=, <= trả về true hoặc false.',
      '&& là AND, || là OR, ! là NOT; dùng để ghép điều kiện.',
    ],
    code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int a = 17, b = 5;\n    cout << "Thuong: " << a / b << endl;\n    cout << "So du: " << a % b << endl;\n    cout << "Lon hon 10 va chan? " << (a > 10 && a % 2 == 0) << endl;\n    return 0;\n}',
  },
  {
    id: 4,
    title: 'Câu điều kiện',
    description: 'Rẽ nhánh chương trình bằng if, else if và else.',
    theory: [
      'if kiểm tra điều kiện; nếu đúng thì chạy khối lệnh bên trong.',
      'else if kiểm tra điều kiện tiếp theo; else chạy khi không điều kiện nào đúng.',
      'Có thể dùng switch cho nhiều giá trị rời rạc của một biến.',
    ],
    code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int diem;\n    cin >> diem;\n    if (diem >= 8) cout << "Gioi";\n    else if (diem >= 5) cout << "Dat";\n    else cout << "Can hoc lai";\n    return 0;\n}',
  },
  {
    id: 5,
    title: 'Vòng lặp',
    description: 'Dùng for, while và do-while để lặp công việc.',
    theory: [
      'for phù hợp khi biết trước số lần lặp; gồm khởi tạo, điều kiện và bước nhảy.',
      'while lặp khi điều kiện còn đúng. do-while luôn chạy ít nhất một lần.',
      'break thoát vòng lặp, continue bỏ lần lặp hiện tại.',
    ],
    code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int tong = 0;\n    for (int i = 1; i <= 5; ++i) tong += i;\n    cout << "Tong 1..5 = " << tong << endl;\n    return 0;\n}',
  },
  {
    id: 6,
    title: 'Mảng',
    description: 'Lưu và duyệt nhiều phần tử trong mảng một/two chiều.',
    theory: [
      'Mảng lưu nhiều phần tử cùng kiểu; chỉ số bắt đầu từ 0.',
      'Duyệt mảng bằng vòng lặp để đọc hoặc thay đổi từng phần tử.',
      'Mảng hai chiều có hàng và cột, truy cập bằng a[row][col].',
    ],
    code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int a[4] = {3, 7, 2, 9};\n    for (int i = 0; i < 4; ++i) cout << a[i] << " ";\n    return 0;\n}',
  },
  {
    id: 7,
    title: 'Hàm',
    description: 'Chia chương trình thành hàm có tham số và giá trị trả về.',
    theory: [
      'Hàm là khối lệnh có tên, giúp tái sử dụng và chia nhỏ bài toán.',
      'Tham số truyền dữ liệu vào hàm; kiểu trả về xác định giá trị hàm gửi lại.',
      'void dùng khi hàm không trả về giá trị.',
    ],
    code: '#include <iostream>\nusing namespace std;\n\nint cong(int a, int b) { return a + b; }\n\nint main() {\n    cout << cong(4, 6) << endl;\n    return 0;\n}',
  },
  {
    id: 8,
    title: 'Con trỏ',
    description: 'Hiểu địa chỉ bộ nhớ và truy cập dữ liệu qua con trỏ.',
    theory: [
      '& lấy địa chỉ biến; * khai báo con trỏ hoặc truy cập giá trị tại địa chỉ.',
      'Con trỏ lưu địa chỉ của biến cùng kiểu.',
      'Dùng con trỏ cẩn thận: không truy cập địa chỉ rỗng hoặc vùng nhớ đã giải phóng.',
    ],
    code: '#include <iostream>\nusing namespace std;\n\nint main() {\n    int x = 10;\n    int *p = &x;\n    cout << "Dia chi: " << p << endl;\n    cout << "Gia tri: " << *p << endl;\n    return 0;\n}',
  },
  {
    id: 9,
    title: 'Chuỗi',
    description: 'Đọc, duyệt và biến đổi ký tự trong chuỗi.',
    theory: [
      'string là kiểu chuỗi của thư viện chuẩn, tiện hơn mảng char.',
      'Dùng length()/size() để lấy độ dài và [] để truy cập ký tự.',
      'getline(cin, s) đọc cả dòng có khoảng trắng.',
    ],
    code: '#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s;\n    getline(cin, s);\n    cout << "Do dai: " << s.length() << endl;\n    return 0;\n}',
  },
  {
    id: 10,
    title: 'Struct',
    description: 'Gom dữ liệu liên quan thành một kiểu riêng.',
    theory: [
      'struct tạo kiểu dữ liệu mới gồm nhiều trường.',
      'Truy cập trường bằng dấu ., hoặc -> nếu dùng con trỏ.',
      'Struct phù hợp để mô tả đối tượng đơn giản như học sinh, sản phẩm.',
    ],
    code: '#include <iostream>\n#include <string>\nusing namespace std;\n\nstruct HocSinh { string ten; int tuoi; };\n\nint main() {\n    HocSinh hs = {"An", 16};\n    cout << hs.ten << " - " << hs.tuoi << endl;\n    return 0;\n}',
  },
  {
    id: 11,
    title: 'Class và OOP',
    description: 'Xây dựng lớp, thuộc tính, phương thức và đóng gói.',
    theory: [
      'Class là khuôn mẫu cho đối tượng; có thuộc tính và phương thức.',
      'private che dữ liệu bên trong, public cho phép truy cập từ ngoài.',
      'Constructor khởi tạo đối tượng; getter/setter kiểm soát truy cập.',
    ],
    code: '#include <iostream>\n#include <string>\nusing namespace std;\n\nclass HocSinh {\n    string ten;\npublic:\n    HocSinh(string t) : ten(t) {}\n    void xinChao() { cout << "Xin chao " << ten << endl; }\n};\n\nint main() { HocSinh hs("An"); hs.xinChao(); return 0; }',
  },
  {
    id: 12,
    title: 'Vector',
    description: 'Dùng mảng động để thêm, xóa và duyệt dữ liệu.',
    theory: [
      'vector là mảng động của thư viện chuẩn, tự thay đổi kích thước.',
      'push_back thêm phần tử cuối; size lấy số phần tử; [] truy cập theo chỉ số.',
      'Dùng range-based for để duyệt vector ngắn gọn.',
    ],
    code: '#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    vector<int> a = {2, 4, 6};\n    a.push_back(8);\n    for (int x : a) cout << x << " ";\n    return 0;\n}',
  },
];
