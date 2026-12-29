// ========== JS: Trắc nghiệm ==========
page((db, main) => {
  const quizSets = [
    {
      topic: 'Cấu trúc chương trình',
      questions: [
        {
          q: 'Trong C++, phát biểu nào đúng về main()?',
          a: [
            'là hàm bắt đầu thực thi chương trình C++.',
            'là hàm chỉ dùng để khai báo biến toàn cục.',
            'là từ khóa kết thúc vòng lặp.',
            'là thư viện nhập xuất.',
          ],
          correct: 0,
          explain: 'là hàm bắt đầu thực thi chương trình C++.',
        },
        {
          q: 'Khi học phần “Cấu trúc chương trình”, cần hiểu main() như thế nào?',
          a: [
            'là từ khóa kết thúc vòng lặp.',
            'là thư viện nhập xuất.',
            'là hàm chỉ dùng để khai báo biến toàn cục.',
            'là hàm bắt đầu thực thi chương trình C++.',
          ],
          correct: 3,
          explain: 'là hàm bắt đầu thực thi chương trình C++.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác main()?',
          a: [
            'là hàm chỉ dùng để khai báo biến toàn cục.',
            'là từ khóa kết thúc vòng lặp.',
            'là hàm bắt đầu thực thi chương trình C++.',
            'là thư viện nhập xuất.',
          ],
          correct: 2,
          explain: 'là hàm bắt đầu thực thi chương trình C++.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với main()?',
          a: [
            'là thư viện nhập xuất.',
            'là hàm bắt đầu thực thi chương trình C++.',
            'là hàm chỉ dùng để khai báo biến toàn cục.',
            'là từ khóa kết thúc vòng lặp.',
          ],
          correct: 1,
          explain: 'là hàm bắt đầu thực thi chương trình C++.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về #include <iostream>?',
          a: [
            'khai báo một lớp có tên iostream.',
            'kết thúc chương trình.',
            'tạo một biến kiểu int.',
            'nạp thư viện hỗ trợ cin và cout.',
          ],
          correct: 3,
          explain: 'nạp thư viện hỗ trợ cin và cout.',
        },
        {
          q: 'Khi học phần “Cấu trúc chương trình”, cần hiểu #include <iostream> như thế nào?',
          a: [
            'tạo một biến kiểu int.',
            'khai báo một lớp có tên iostream.',
            'nạp thư viện hỗ trợ cin và cout.',
            'kết thúc chương trình.',
          ],
          correct: 2,
          explain: 'nạp thư viện hỗ trợ cin và cout.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác #include <iostream>?',
          a: [
            'kết thúc chương trình.',
            'nạp thư viện hỗ trợ cin và cout.',
            'tạo một biến kiểu int.',
            'khai báo một lớp có tên iostream.',
          ],
          correct: 1,
          explain: 'nạp thư viện hỗ trợ cin và cout.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với #include <iostream>?',
          a: [
            'nạp thư viện hỗ trợ cin và cout.',
            'khai báo một lớp có tên iostream.',
            'kết thúc chương trình.',
            'tạo một biến kiểu int.',
          ],
          correct: 0,
          explain: 'nạp thư viện hỗ trợ cin và cout.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về cout?',
          a: [
            'dùng để khai báo hàm.',
            'dùng để lặp.',
            'dùng để xuất dữ liệu ra màn hình.',
            'dùng để nhập dữ liệu từ bàn phím.',
          ],
          correct: 2,
          explain: 'dùng để xuất dữ liệu ra màn hình.',
        },
        {
          q: 'Khi học phần “Cấu trúc chương trình”, cần hiểu cout như thế nào?',
          a: [
            'dùng để nhập dữ liệu từ bàn phím.',
            'dùng để xuất dữ liệu ra màn hình.',
            'dùng để khai báo hàm.',
            'dùng để lặp.',
          ],
          correct: 1,
          explain: 'dùng để xuất dữ liệu ra màn hình.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác cout?',
          a: [
            'dùng để xuất dữ liệu ra màn hình.',
            'dùng để lặp.',
            'dùng để nhập dữ liệu từ bàn phím.',
            'dùng để khai báo hàm.',
          ],
          correct: 0,
          explain: 'dùng để xuất dữ liệu ra màn hình.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với cout?',
          a: [
            'dùng để nhập dữ liệu từ bàn phím.',
            'dùng để khai báo hàm.',
            'dùng để lặp.',
            'dùng để xuất dữ liệu ra màn hình.',
          ],
          correct: 3,
          explain: 'dùng để xuất dữ liệu ra màn hình.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về cin?',
          a: [
            'dùng để kết thúc hàm.',
            'dùng để nhận dữ liệu nhập từ bàn phím.',
            'dùng để in dữ liệu.',
            'dùng để khai báo hằng.',
          ],
          correct: 1,
          explain: 'dùng để nhận dữ liệu nhập từ bàn phím.',
        },
        {
          q: 'Khi học phần “Cấu trúc chương trình”, cần hiểu cin như thế nào?',
          a: [
            'dùng để nhận dữ liệu nhập từ bàn phím.',
            'dùng để khai báo hằng.',
            'dùng để kết thúc hàm.',
            'dùng để in dữ liệu.',
          ],
          correct: 0,
          explain: 'dùng để nhận dữ liệu nhập từ bàn phím.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác cin?',
          a: [
            'dùng để kết thúc hàm.',
            'dùng để in dữ liệu.',
            'dùng để khai báo hằng.',
            'dùng để nhận dữ liệu nhập từ bàn phím.',
          ],
          correct: 3,
          explain: 'dùng để nhận dữ liệu nhập từ bàn phím.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với cin?',
          a: [
            'dùng để khai báo hằng.',
            'dùng để kết thúc hàm.',
            'dùng để nhận dữ liệu nhập từ bàn phím.',
            'dùng để in dữ liệu.',
          ],
          correct: 2,
          explain: 'dùng để nhận dữ liệu nhập từ bàn phím.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về ;?',
          a: [
            'đánh dấu kết thúc một câu lệnh thông thường.',
            'mở đầu một khối lệnh.',
            'bắt đầu chú thích nhiều dòng.',
            'khai báo thư viện.',
          ],
          correct: 0,
          explain: 'đánh dấu kết thúc một câu lệnh thông thường.',
        },
        {
          q: 'Khi học phần “Cấu trúc chương trình”, cần hiểu ; như thế nào?',
          a: [
            'bắt đầu chú thích nhiều dòng.',
            'khai báo thư viện.',
            'mở đầu một khối lệnh.',
            'đánh dấu kết thúc một câu lệnh thông thường.',
          ],
          correct: 3,
          explain: 'đánh dấu kết thúc một câu lệnh thông thường.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác ;?',
          a: [
            'mở đầu một khối lệnh.',
            'bắt đầu chú thích nhiều dòng.',
            'đánh dấu kết thúc một câu lệnh thông thường.',
            'khai báo thư viện.',
          ],
          correct: 2,
          explain: 'đánh dấu kết thúc một câu lệnh thông thường.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với ;?',
          a: [
            'khai báo thư viện.',
            'đánh dấu kết thúc một câu lệnh thông thường.',
            'mở đầu một khối lệnh.',
            'bắt đầu chú thích nhiều dòng.',
          ],
          correct: 1,
          explain: 'đánh dấu kết thúc một câu lệnh thông thường.',
        },
      ],
    },
    {
      topic: 'Biến và kiểu dữ liệu',
      questions: [
        {
          q: 'Trong C++, phát biểu nào đúng về int?',
          a: [
            'là kiểu dữ liệu ký tự.',
            'là kiểu dữ liệu logic.',
            'là kiểu dữ liệu chuỗi.',
            'là kiểu dữ liệu số nguyên.',
          ],
          correct: 3,
          explain: 'là kiểu dữ liệu số nguyên.',
        },
        {
          q: 'Khi học phần “Biến và kiểu dữ liệu”, cần hiểu int như thế nào?',
          a: [
            'là kiểu dữ liệu chuỗi.',
            'là kiểu dữ liệu ký tự.',
            'là kiểu dữ liệu số nguyên.',
            'là kiểu dữ liệu logic.',
          ],
          correct: 2,
          explain: 'là kiểu dữ liệu số nguyên.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác int?',
          a: [
            'là kiểu dữ liệu logic.',
            'là kiểu dữ liệu số nguyên.',
            'là kiểu dữ liệu chuỗi.',
            'là kiểu dữ liệu ký tự.',
          ],
          correct: 1,
          explain: 'là kiểu dữ liệu số nguyên.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với int?',
          a: [
            'là kiểu dữ liệu số nguyên.',
            'là kiểu dữ liệu ký tự.',
            'là kiểu dữ liệu logic.',
            'là kiểu dữ liệu chuỗi.',
          ],
          correct: 0,
          explain: 'là kiểu dữ liệu số nguyên.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về double?',
          a: [
            'lưu đúng một ký tự.',
            'chỉ lưu true hoặc false.',
            'lưu số thực với độ chính xác cao hơn float.',
            'chỉ lưu số nguyên.',
          ],
          correct: 2,
          explain: 'lưu số thực với độ chính xác cao hơn float.',
        },
        {
          q: 'Khi học phần “Biến và kiểu dữ liệu”, cần hiểu double như thế nào?',
          a: [
            'chỉ lưu số nguyên.',
            'lưu số thực với độ chính xác cao hơn float.',
            'lưu đúng một ký tự.',
            'chỉ lưu true hoặc false.',
          ],
          correct: 1,
          explain: 'lưu số thực với độ chính xác cao hơn float.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác double?',
          a: [
            'lưu số thực với độ chính xác cao hơn float.',
            'chỉ lưu true hoặc false.',
            'chỉ lưu số nguyên.',
            'lưu đúng một ký tự.',
          ],
          correct: 0,
          explain: 'lưu số thực với độ chính xác cao hơn float.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với double?',
          a: [
            'chỉ lưu số nguyên.',
            'lưu đúng một ký tự.',
            'chỉ lưu true hoặc false.',
            'lưu số thực với độ chính xác cao hơn float.',
          ],
          correct: 3,
          explain: 'lưu số thực với độ chính xác cao hơn float.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về char?',
          a: [
            'dùng để lưu mảng số nguyên.',
            'dùng để lưu một ký tự.',
            'dùng để lưu một câu văn.',
            'dùng để lưu số thực.',
          ],
          correct: 1,
          explain: 'dùng để lưu một ký tự.',
        },
        {
          q: 'Khi học phần “Biến và kiểu dữ liệu”, cần hiểu char như thế nào?',
          a: [
            'dùng để lưu một ký tự.',
            'dùng để lưu số thực.',
            'dùng để lưu mảng số nguyên.',
            'dùng để lưu một câu văn.',
          ],
          correct: 0,
          explain: 'dùng để lưu một ký tự.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác char?',
          a: [
            'dùng để lưu mảng số nguyên.',
            'dùng để lưu một câu văn.',
            'dùng để lưu số thực.',
            'dùng để lưu một ký tự.',
          ],
          correct: 3,
          explain: 'dùng để lưu một ký tự.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với char?',
          a: [
            'dùng để lưu số thực.',
            'dùng để lưu mảng số nguyên.',
            'dùng để lưu một ký tự.',
            'dùng để lưu một câu văn.',
          ],
          correct: 2,
          explain: 'dùng để lưu một ký tự.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về bool?',
          a: [
            'chỉ nhận giá trị true hoặc false.',
            'nhận mọi chuỗi ký tự.',
            'chỉ nhận số thực.',
            'dùng để lưu ký tự Unicode bất kỳ.',
          ],
          correct: 0,
          explain: 'chỉ nhận giá trị true hoặc false.',
        },
        {
          q: 'Khi học phần “Biến và kiểu dữ liệu”, cần hiểu bool như thế nào?',
          a: [
            'chỉ nhận số thực.',
            'dùng để lưu ký tự Unicode bất kỳ.',
            'nhận mọi chuỗi ký tự.',
            'chỉ nhận giá trị true hoặc false.',
          ],
          correct: 3,
          explain: 'chỉ nhận giá trị true hoặc false.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác bool?',
          a: [
            'nhận mọi chuỗi ký tự.',
            'chỉ nhận số thực.',
            'chỉ nhận giá trị true hoặc false.',
            'dùng để lưu ký tự Unicode bất kỳ.',
          ],
          correct: 2,
          explain: 'chỉ nhận giá trị true hoặc false.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với bool?',
          a: [
            'dùng để lưu ký tự Unicode bất kỳ.',
            'chỉ nhận giá trị true hoặc false.',
            'nhận mọi chuỗi ký tự.',
            'chỉ nhận số thực.',
          ],
          correct: 1,
          explain: 'chỉ nhận giá trị true hoặc false.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về const?',
          a: [
            'xóa biến khỏi bộ nhớ.',
            'tự động tăng biến.',
            'khai báo hàm ảo.',
            'khai báo biến không thể thay đổi giá trị sau khi khởi tạo.',
          ],
          correct: 3,
          explain: 'khai báo biến không thể thay đổi giá trị sau khi khởi tạo.',
        },
        {
          q: 'Khi học phần “Biến và kiểu dữ liệu”, cần hiểu const như thế nào?',
          a: [
            'khai báo hàm ảo.',
            'xóa biến khỏi bộ nhớ.',
            'khai báo biến không thể thay đổi giá trị sau khi khởi tạo.',
            'tự động tăng biến.',
          ],
          correct: 2,
          explain: 'khai báo biến không thể thay đổi giá trị sau khi khởi tạo.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác const?',
          a: [
            'tự động tăng biến.',
            'khai báo biến không thể thay đổi giá trị sau khi khởi tạo.',
            'khai báo hàm ảo.',
            'xóa biến khỏi bộ nhớ.',
          ],
          correct: 1,
          explain: 'khai báo biến không thể thay đổi giá trị sau khi khởi tạo.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với const?',
          a: [
            'khai báo biến không thể thay đổi giá trị sau khi khởi tạo.',
            'xóa biến khỏi bộ nhớ.',
            'tự động tăng biến.',
            'khai báo hàm ảo.',
          ],
          correct: 0,
          explain: 'khai báo biến không thể thay đổi giá trị sau khi khởi tạo.',
        },
      ],
    },
    {
      topic: 'Toán tử',
      questions: [
        {
          q: 'Trong C++, phát biểu nào đúng về +?',
          a: [
            'so sánh hai giá trị bằng nhau.',
            'đảo giá trị logic.',
            'thực hiện phép cộng số học.',
            'thực hiện phép chia lấy dư.',
          ],
          correct: 2,
          explain: 'thực hiện phép cộng số học.',
        },
        {
          q: 'Khi học phần “Toán tử”, cần hiểu + như thế nào?',
          a: [
            'thực hiện phép chia lấy dư.',
            'thực hiện phép cộng số học.',
            'so sánh hai giá trị bằng nhau.',
            'đảo giá trị logic.',
          ],
          correct: 1,
          explain: 'thực hiện phép cộng số học.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác +?',
          a: [
            'thực hiện phép cộng số học.',
            'đảo giá trị logic.',
            'thực hiện phép chia lấy dư.',
            'so sánh hai giá trị bằng nhau.',
          ],
          correct: 0,
          explain: 'thực hiện phép cộng số học.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với +?',
          a: [
            'thực hiện phép chia lấy dư.',
            'so sánh hai giá trị bằng nhau.',
            'đảo giá trị logic.',
            'thực hiện phép cộng số học.',
          ],
          correct: 3,
          explain: 'thực hiện phép cộng số học.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về %?',
          a: [
            'nối hai chuỗi.',
            'lấy phần dư của phép chia số nguyên.',
            'chia hai số thực.',
            'lũy thừa.',
          ],
          correct: 1,
          explain: 'lấy phần dư của phép chia số nguyên.',
        },
        {
          q: 'Khi học phần “Toán tử”, cần hiểu % như thế nào?',
          a: [
            'lấy phần dư của phép chia số nguyên.',
            'lũy thừa.',
            'nối hai chuỗi.',
            'chia hai số thực.',
          ],
          correct: 0,
          explain: 'lấy phần dư của phép chia số nguyên.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác %?',
          a: [
            'nối hai chuỗi.',
            'chia hai số thực.',
            'lũy thừa.',
            'lấy phần dư của phép chia số nguyên.',
          ],
          correct: 3,
          explain: 'lấy phần dư của phép chia số nguyên.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với %?',
          a: [
            'lũy thừa.',
            'nối hai chuỗi.',
            'lấy phần dư của phép chia số nguyên.',
            'chia hai số thực.',
          ],
          correct: 2,
          explain: 'lấy phần dư của phép chia số nguyên.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về ==?',
          a: [
            'kiểm tra hai giá trị có bằng nhau không.',
            'gán giá trị cho biến.',
            'kiểm tra khác nhau.',
            'tăng biến một đơn vị.',
          ],
          correct: 0,
          explain: 'kiểm tra hai giá trị có bằng nhau không.',
        },
        {
          q: 'Khi học phần “Toán tử”, cần hiểu == như thế nào?',
          a: [
            'kiểm tra khác nhau.',
            'tăng biến một đơn vị.',
            'gán giá trị cho biến.',
            'kiểm tra hai giá trị có bằng nhau không.',
          ],
          correct: 3,
          explain: 'kiểm tra hai giá trị có bằng nhau không.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác ==?',
          a: [
            'gán giá trị cho biến.',
            'kiểm tra khác nhau.',
            'kiểm tra hai giá trị có bằng nhau không.',
            'tăng biến một đơn vị.',
          ],
          correct: 2,
          explain: 'kiểm tra hai giá trị có bằng nhau không.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với ==?',
          a: [
            'tăng biến một đơn vị.',
            'kiểm tra hai giá trị có bằng nhau không.',
            'gán giá trị cho biến.',
            'kiểm tra khác nhau.',
          ],
          correct: 1,
          explain: 'kiểm tra hai giá trị có bằng nhau không.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về &&?',
          a: [
            'là toán tử logic OR.',
            'là toán tử phủ định.',
            'là toán tử chia lấy dư.',
            'là toán tử logic AND.',
          ],
          correct: 3,
          explain: 'là toán tử logic AND.',
        },
        {
          q: 'Khi học phần “Toán tử”, cần hiểu && như thế nào?',
          a: [
            'là toán tử chia lấy dư.',
            'là toán tử logic OR.',
            'là toán tử logic AND.',
            'là toán tử phủ định.',
          ],
          correct: 2,
          explain: 'là toán tử logic AND.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác &&?',
          a: [
            'là toán tử phủ định.',
            'là toán tử logic AND.',
            'là toán tử chia lấy dư.',
            'là toán tử logic OR.',
          ],
          correct: 1,
          explain: 'là toán tử logic AND.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với &&?',
          a: [
            'là toán tử logic AND.',
            'là toán tử logic OR.',
            'là toán tử phủ định.',
            'là toán tử chia lấy dư.',
          ],
          correct: 0,
          explain: 'là toán tử logic AND.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về ++?',
          a: [
            'nhân biến với hai.',
            'đặt biến về 0.',
            'tăng giá trị biến lên một đơn vị.',
            'giảm giá trị biến một đơn vị.',
          ],
          correct: 2,
          explain: 'tăng giá trị biến lên một đơn vị.',
        },
        {
          q: 'Khi học phần “Toán tử”, cần hiểu ++ như thế nào?',
          a: [
            'giảm giá trị biến một đơn vị.',
            'tăng giá trị biến lên một đơn vị.',
            'nhân biến với hai.',
            'đặt biến về 0.',
          ],
          correct: 1,
          explain: 'tăng giá trị biến lên một đơn vị.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác ++?',
          a: [
            'tăng giá trị biến lên một đơn vị.',
            'đặt biến về 0.',
            'giảm giá trị biến một đơn vị.',
            'nhân biến với hai.',
          ],
          correct: 0,
          explain: 'tăng giá trị biến lên một đơn vị.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với ++?',
          a: [
            'giảm giá trị biến một đơn vị.',
            'nhân biến với hai.',
            'đặt biến về 0.',
            'tăng giá trị biến lên một đơn vị.',
          ],
          correct: 3,
          explain: 'tăng giá trị biến lên một đơn vị.',
        },
      ],
    },
    {
      topic: 'Câu điều kiện',
      questions: [
        {
          q: 'Trong C++, phát biểu nào đúng về if?',
          a: [
            'kết thúc chương trình.',
            'thực hiện khối lệnh khi điều kiện đúng.',
            'lặp lại khối lệnh vô hạn.',
            'khai báo kiểu dữ liệu.',
          ],
          correct: 1,
          explain: 'thực hiện khối lệnh khi điều kiện đúng.',
        },
        {
          q: 'Khi học phần “Câu điều kiện”, cần hiểu if như thế nào?',
          a: [
            'thực hiện khối lệnh khi điều kiện đúng.',
            'khai báo kiểu dữ liệu.',
            'kết thúc chương trình.',
            'lặp lại khối lệnh vô hạn.',
          ],
          correct: 0,
          explain: 'thực hiện khối lệnh khi điều kiện đúng.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác if?',
          a: [
            'kết thúc chương trình.',
            'lặp lại khối lệnh vô hạn.',
            'khai báo kiểu dữ liệu.',
            'thực hiện khối lệnh khi điều kiện đúng.',
          ],
          correct: 3,
          explain: 'thực hiện khối lệnh khi điều kiện đúng.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với if?',
          a: [
            'khai báo kiểu dữ liệu.',
            'kết thúc chương trình.',
            'thực hiện khối lệnh khi điều kiện đúng.',
            'lặp lại khối lệnh vô hạn.',
          ],
          correct: 2,
          explain: 'thực hiện khối lệnh khi điều kiện đúng.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về else?',
          a: [
            'xử lý nhánh còn lại khi điều kiện if không đúng.',
            'khai báo điều kiện mới bắt buộc.',
            'tạo vòng lặp.',
            'nhập dữ liệu.',
          ],
          correct: 0,
          explain: 'xử lý nhánh còn lại khi điều kiện if không đúng.',
        },
        {
          q: 'Khi học phần “Câu điều kiện”, cần hiểu else như thế nào?',
          a: [
            'tạo vòng lặp.',
            'nhập dữ liệu.',
            'khai báo điều kiện mới bắt buộc.',
            'xử lý nhánh còn lại khi điều kiện if không đúng.',
          ],
          correct: 3,
          explain: 'xử lý nhánh còn lại khi điều kiện if không đúng.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác else?',
          a: [
            'khai báo điều kiện mới bắt buộc.',
            'tạo vòng lặp.',
            'xử lý nhánh còn lại khi điều kiện if không đúng.',
            'nhập dữ liệu.',
          ],
          correct: 2,
          explain: 'xử lý nhánh còn lại khi điều kiện if không đúng.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với else?',
          a: [
            'nhập dữ liệu.',
            'xử lý nhánh còn lại khi điều kiện if không đúng.',
            'khai báo điều kiện mới bắt buộc.',
            'tạo vòng lặp.',
          ],
          correct: 1,
          explain: 'xử lý nhánh còn lại khi điều kiện if không đúng.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về else if?',
          a: [
            'kết thúc toàn bộ chương trình.',
            'khai báo mảng.',
            'khởi tạo con trỏ.',
            'kiểm tra thêm một điều kiện khi các nhánh trước không thỏa.',
          ],
          correct: 3,
          explain: 'kiểm tra thêm một điều kiện khi các nhánh trước không thỏa.',
        },
        {
          q: 'Khi học phần “Câu điều kiện”, cần hiểu else if như thế nào?',
          a: [
            'khởi tạo con trỏ.',
            'kết thúc toàn bộ chương trình.',
            'kiểm tra thêm một điều kiện khi các nhánh trước không thỏa.',
            'khai báo mảng.',
          ],
          correct: 2,
          explain: 'kiểm tra thêm một điều kiện khi các nhánh trước không thỏa.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác else if?',
          a: [
            'khai báo mảng.',
            'kiểm tra thêm một điều kiện khi các nhánh trước không thỏa.',
            'khởi tạo con trỏ.',
            'kết thúc toàn bộ chương trình.',
          ],
          correct: 1,
          explain: 'kiểm tra thêm một điều kiện khi các nhánh trước không thỏa.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với else if?',
          a: [
            'kiểm tra thêm một điều kiện khi các nhánh trước không thỏa.',
            'kết thúc toàn bộ chương trình.',
            'khai báo mảng.',
            'khởi tạo con trỏ.',
          ],
          correct: 0,
          explain: 'kiểm tra thêm một điều kiện khi các nhánh trước không thỏa.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về switch?',
          a: [
            'khai báo hàm.',
            'đọc dữ liệu từ tệp.',
            'rẽ nhánh dựa trên giá trị của một biểu thức.',
            'lặp theo số lần xác định.',
          ],
          correct: 2,
          explain: 'rẽ nhánh dựa trên giá trị của một biểu thức.',
        },
        {
          q: 'Khi học phần “Câu điều kiện”, cần hiểu switch như thế nào?',
          a: [
            'lặp theo số lần xác định.',
            'rẽ nhánh dựa trên giá trị của một biểu thức.',
            'khai báo hàm.',
            'đọc dữ liệu từ tệp.',
          ],
          correct: 1,
          explain: 'rẽ nhánh dựa trên giá trị của một biểu thức.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác switch?',
          a: [
            'rẽ nhánh dựa trên giá trị của một biểu thức.',
            'đọc dữ liệu từ tệp.',
            'lặp theo số lần xác định.',
            'khai báo hàm.',
          ],
          correct: 0,
          explain: 'rẽ nhánh dựa trên giá trị của một biểu thức.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với switch?',
          a: [
            'lặp theo số lần xác định.',
            'khai báo hàm.',
            'đọc dữ liệu từ tệp.',
            'rẽ nhánh dựa trên giá trị của một biểu thức.',
          ],
          correct: 3,
          explain: 'rẽ nhánh dựa trên giá trị của một biểu thức.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về break?',
          a: [
            'khai báo biến.',
            'thoát khỏi switch hoặc vòng lặp gần nhất.',
            'bỏ qua lần lặp hiện tại.',
            'quay về đầu hàm.',
          ],
          correct: 1,
          explain: 'thoát khỏi switch hoặc vòng lặp gần nhất.',
        },
        {
          q: 'Khi học phần “Câu điều kiện”, cần hiểu break như thế nào?',
          a: [
            'thoát khỏi switch hoặc vòng lặp gần nhất.',
            'quay về đầu hàm.',
            'khai báo biến.',
            'bỏ qua lần lặp hiện tại.',
          ],
          correct: 0,
          explain: 'thoát khỏi switch hoặc vòng lặp gần nhất.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác break?',
          a: [
            'khai báo biến.',
            'bỏ qua lần lặp hiện tại.',
            'quay về đầu hàm.',
            'thoát khỏi switch hoặc vòng lặp gần nhất.',
          ],
          correct: 3,
          explain: 'thoát khỏi switch hoặc vòng lặp gần nhất.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với break?',
          a: [
            'quay về đầu hàm.',
            'khai báo biến.',
            'thoát khỏi switch hoặc vòng lặp gần nhất.',
            'bỏ qua lần lặp hiện tại.',
          ],
          correct: 2,
          explain: 'thoát khỏi switch hoặc vòng lặp gần nhất.',
        },
      ],
    },
    {
      topic: 'Vòng lặp',
      questions: [
        {
          q: 'Trong C++, phát biểu nào đúng về for?',
          a: [
            'thường dùng khi biết trước số lần lặp.',
            'chỉ dùng để khai báo lớp.',
            'luôn chạy đúng một lần.',
            'dùng để cấp phát bộ nhớ.',
          ],
          correct: 0,
          explain: 'thường dùng khi biết trước số lần lặp.',
        },
        {
          q: 'Khi học phần “Vòng lặp”, cần hiểu for như thế nào?',
          a: [
            'luôn chạy đúng một lần.',
            'dùng để cấp phát bộ nhớ.',
            'chỉ dùng để khai báo lớp.',
            'thường dùng khi biết trước số lần lặp.',
          ],
          correct: 3,
          explain: 'thường dùng khi biết trước số lần lặp.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác for?',
          a: [
            'chỉ dùng để khai báo lớp.',
            'luôn chạy đúng một lần.',
            'thường dùng khi biết trước số lần lặp.',
            'dùng để cấp phát bộ nhớ.',
          ],
          correct: 2,
          explain: 'thường dùng khi biết trước số lần lặp.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với for?',
          a: [
            'dùng để cấp phát bộ nhớ.',
            'thường dùng khi biết trước số lần lặp.',
            'chỉ dùng để khai báo lớp.',
            'luôn chạy đúng một lần.',
          ],
          correct: 1,
          explain: 'thường dùng khi biết trước số lần lặp.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về while?',
          a: [
            'kiểm tra điều kiện sau thân vòng lặp.',
            'không cần điều kiện.',
            'chỉ chạy khi điều kiện sai.',
            'kiểm tra điều kiện trước mỗi lần thực hiện thân vòng lặp.',
          ],
          correct: 3,
          explain: 'kiểm tra điều kiện trước mỗi lần thực hiện thân vòng lặp.',
        },
        {
          q: 'Khi học phần “Vòng lặp”, cần hiểu while như thế nào?',
          a: [
            'chỉ chạy khi điều kiện sai.',
            'kiểm tra điều kiện sau thân vòng lặp.',
            'kiểm tra điều kiện trước mỗi lần thực hiện thân vòng lặp.',
            'không cần điều kiện.',
          ],
          correct: 2,
          explain: 'kiểm tra điều kiện trước mỗi lần thực hiện thân vòng lặp.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác while?',
          a: [
            'không cần điều kiện.',
            'kiểm tra điều kiện trước mỗi lần thực hiện thân vòng lặp.',
            'chỉ chạy khi điều kiện sai.',
            'kiểm tra điều kiện sau thân vòng lặp.',
          ],
          correct: 1,
          explain: 'kiểm tra điều kiện trước mỗi lần thực hiện thân vòng lặp.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với while?',
          a: [
            'kiểm tra điều kiện trước mỗi lần thực hiện thân vòng lặp.',
            'kiểm tra điều kiện sau thân vòng lặp.',
            'không cần điều kiện.',
            'chỉ chạy khi điều kiện sai.',
          ],
          correct: 0,
          explain: 'kiểm tra điều kiện trước mỗi lần thực hiện thân vòng lặp.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về do...while?',
          a: [
            'chỉ dùng với mảng.',
            'là một kiểu dữ liệu.',
            'thực hiện thân vòng lặp ít nhất một lần.',
            'luôn không chạy lần nào.',
          ],
          correct: 2,
          explain: 'thực hiện thân vòng lặp ít nhất một lần.',
        },
        {
          q: 'Khi học phần “Vòng lặp”, cần hiểu do...while như thế nào?',
          a: [
            'luôn không chạy lần nào.',
            'thực hiện thân vòng lặp ít nhất một lần.',
            'chỉ dùng với mảng.',
            'là một kiểu dữ liệu.',
          ],
          correct: 1,
          explain: 'thực hiện thân vòng lặp ít nhất một lần.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác do...while?',
          a: [
            'thực hiện thân vòng lặp ít nhất một lần.',
            'là một kiểu dữ liệu.',
            'luôn không chạy lần nào.',
            'chỉ dùng với mảng.',
          ],
          correct: 0,
          explain: 'thực hiện thân vòng lặp ít nhất một lần.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với do...while?',
          a: [
            'luôn không chạy lần nào.',
            'chỉ dùng với mảng.',
            'là một kiểu dữ liệu.',
            'thực hiện thân vòng lặp ít nhất một lần.',
          ],
          correct: 3,
          explain: 'thực hiện thân vòng lặp ít nhất một lần.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về continue?',
          a: [
            'thoát khỏi hàm.',
            'bỏ qua phần còn lại của lần lặp hiện tại.',
            'thoát hẳn khỏi vòng lặp.',
            'kết thúc chương trình.',
          ],
          correct: 1,
          explain: 'bỏ qua phần còn lại của lần lặp hiện tại.',
        },
        {
          q: 'Khi học phần “Vòng lặp”, cần hiểu continue như thế nào?',
          a: [
            'bỏ qua phần còn lại của lần lặp hiện tại.',
            'kết thúc chương trình.',
            'thoát khỏi hàm.',
            'thoát hẳn khỏi vòng lặp.',
          ],
          correct: 0,
          explain: 'bỏ qua phần còn lại của lần lặp hiện tại.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác continue?',
          a: [
            'thoát khỏi hàm.',
            'thoát hẳn khỏi vòng lặp.',
            'kết thúc chương trình.',
            'bỏ qua phần còn lại của lần lặp hiện tại.',
          ],
          correct: 3,
          explain: 'bỏ qua phần còn lại của lần lặp hiện tại.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với continue?',
          a: [
            'kết thúc chương trình.',
            'thoát khỏi hàm.',
            'bỏ qua phần còn lại của lần lặp hiện tại.',
            'thoát hẳn khỏi vòng lặp.',
          ],
          correct: 2,
          explain: 'bỏ qua phần còn lại của lần lặp hiện tại.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về i++?',
          a: [
            'tăng i lên 1 sau mỗi lần thực hiện biểu thức.',
            'giảm i xuống 1.',
            'gán i bằng 0.',
            'nhân i với i.',
          ],
          correct: 0,
          explain: 'tăng i lên 1 sau mỗi lần thực hiện biểu thức.',
        },
        {
          q: 'Khi học phần “Vòng lặp”, cần hiểu i++ như thế nào?',
          a: [
            'gán i bằng 0.',
            'nhân i với i.',
            'giảm i xuống 1.',
            'tăng i lên 1 sau mỗi lần thực hiện biểu thức.',
          ],
          correct: 3,
          explain: 'tăng i lên 1 sau mỗi lần thực hiện biểu thức.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác i++?',
          a: [
            'giảm i xuống 1.',
            'gán i bằng 0.',
            'tăng i lên 1 sau mỗi lần thực hiện biểu thức.',
            'nhân i với i.',
          ],
          correct: 2,
          explain: 'tăng i lên 1 sau mỗi lần thực hiện biểu thức.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với i++?',
          a: [
            'nhân i với i.',
            'tăng i lên 1 sau mỗi lần thực hiện biểu thức.',
            'giảm i xuống 1.',
            'gán i bằng 0.',
          ],
          correct: 1,
          explain: 'tăng i lên 1 sau mỗi lần thực hiện biểu thức.',
        },
      ],
    },
    {
      topic: 'Mảng',
      questions: [
        {
          q: 'Trong C++, phát biểu nào đúng về int a[5]?',
          a: [
            'khai báo 5 mảng kiểu int.',
            'khai báo mảng có chỉ số từ 1 đến 5.',
            'khai báo một biến int.',
            'khai báo mảng gồm 5 phần tử kiểu int.',
          ],
          correct: 3,
          explain: 'khai báo mảng gồm 5 phần tử kiểu int.',
        },
        {
          q: 'Khi học phần “Mảng”, cần hiểu int a[5] như thế nào?',
          a: [
            'khai báo một biến int.',
            'khai báo 5 mảng kiểu int.',
            'khai báo mảng gồm 5 phần tử kiểu int.',
            'khai báo mảng có chỉ số từ 1 đến 5.',
          ],
          correct: 2,
          explain: 'khai báo mảng gồm 5 phần tử kiểu int.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác int a[5]?',
          a: [
            'khai báo mảng có chỉ số từ 1 đến 5.',
            'khai báo mảng gồm 5 phần tử kiểu int.',
            'khai báo một biến int.',
            'khai báo 5 mảng kiểu int.',
          ],
          correct: 1,
          explain: 'khai báo mảng gồm 5 phần tử kiểu int.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với int a[5]?',
          a: [
            'khai báo mảng gồm 5 phần tử kiểu int.',
            'khai báo 5 mảng kiểu int.',
            'khai báo mảng có chỉ số từ 1 đến 5.',
            'khai báo một biến int.',
          ],
          correct: 0,
          explain: 'khai báo mảng gồm 5 phần tử kiểu int.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về a[0]?',
          a: [
            'truy cập phần tử cuối cùng của mọi mảng.',
            'truy cập số lượng phần tử.',
            'truy cập phần tử đầu tiên của mảng.',
            'truy cập phần tử thứ hai.',
          ],
          correct: 2,
          explain: 'truy cập phần tử đầu tiên của mảng.',
        },
        {
          q: 'Khi học phần “Mảng”, cần hiểu a[0] như thế nào?',
          a: [
            'truy cập phần tử thứ hai.',
            'truy cập phần tử đầu tiên của mảng.',
            'truy cập phần tử cuối cùng của mọi mảng.',
            'truy cập số lượng phần tử.',
          ],
          correct: 1,
          explain: 'truy cập phần tử đầu tiên của mảng.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác a[0]?',
          a: [
            'truy cập phần tử đầu tiên của mảng.',
            'truy cập số lượng phần tử.',
            'truy cập phần tử thứ hai.',
            'truy cập phần tử cuối cùng của mọi mảng.',
          ],
          correct: 0,
          explain: 'truy cập phần tử đầu tiên của mảng.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với a[0]?',
          a: [
            'truy cập phần tử thứ hai.',
            'truy cập phần tử cuối cùng của mọi mảng.',
            'truy cập số lượng phần tử.',
            'truy cập phần tử đầu tiên của mảng.',
          ],
          correct: 3,
          explain: 'truy cập phần tử đầu tiên của mảng.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về Chỉ số mảng?',
          a: [
            'không có giới hạn.',
            'bắt đầu từ 0 trong C++.',
            'luôn bắt đầu từ 1.',
            'bắt đầu từ -1.',
          ],
          correct: 1,
          explain: 'bắt đầu từ 0 trong C++.',
        },
        {
          q: 'Khi học phần “Mảng”, cần hiểu Chỉ số mảng như thế nào?',
          a: [
            'bắt đầu từ 0 trong C++.',
            'bắt đầu từ -1.',
            'không có giới hạn.',
            'luôn bắt đầu từ 1.',
          ],
          correct: 0,
          explain: 'bắt đầu từ 0 trong C++.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác Chỉ số mảng?',
          a: [
            'không có giới hạn.',
            'luôn bắt đầu từ 1.',
            'bắt đầu từ -1.',
            'bắt đầu từ 0 trong C++.',
          ],
          correct: 3,
          explain: 'bắt đầu từ 0 trong C++.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với Chỉ số mảng?',
          a: [
            'bắt đầu từ -1.',
            'không có giới hạn.',
            'bắt đầu từ 0 trong C++.',
            'luôn bắt đầu từ 1.',
          ],
          correct: 2,
          explain: 'bắt đầu từ 0 trong C++.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về int a[3][4]?',
          a: [
            'khai báo mảng hai chiều có 3 hàng và 4 cột.',
            'khai báo mảng một chiều 12 phần tử.',
            'khai báo 4 hàng 3 cột.',
            'khai báo 3 biến int.',
          ],
          correct: 0,
          explain: 'khai báo mảng hai chiều có 3 hàng và 4 cột.',
        },
        {
          q: 'Khi học phần “Mảng”, cần hiểu int a[3][4] như thế nào?',
          a: [
            'khai báo 4 hàng 3 cột.',
            'khai báo 3 biến int.',
            'khai báo mảng một chiều 12 phần tử.',
            'khai báo mảng hai chiều có 3 hàng và 4 cột.',
          ],
          correct: 3,
          explain: 'khai báo mảng hai chiều có 3 hàng và 4 cột.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác int a[3][4]?',
          a: [
            'khai báo mảng một chiều 12 phần tử.',
            'khai báo 4 hàng 3 cột.',
            'khai báo mảng hai chiều có 3 hàng và 4 cột.',
            'khai báo 3 biến int.',
          ],
          correct: 2,
          explain: 'khai báo mảng hai chiều có 3 hàng và 4 cột.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với int a[3][4]?',
          a: [
            'khai báo 3 biến int.',
            'khai báo mảng hai chiều có 3 hàng và 4 cột.',
            'khai báo mảng một chiều 12 phần tử.',
            'khai báo 4 hàng 3 cột.',
          ],
          correct: 1,
          explain: 'khai báo mảng hai chiều có 3 hàng và 4 cột.',
        },
        {
          q: 'Trong C++, phát biểu nào đúng về sizeof(a)/sizeof(a[0])?',
          a: [
            'tính tổng các phần tử.',
            'sắp xếp mảng tăng dần.',
            'đếm số phần tử chẵn.',
            'có thể tính số phần tử của mảng tĩnh một chiều a.',
          ],
          correct: 3,
          explain: 'có thể tính số phần tử của mảng tĩnh một chiều a.',
        },
        {
          q: 'Khi học phần “Mảng”, cần hiểu sizeof(a)/sizeof(a[0]) như thế nào?',
          a: [
            'đếm số phần tử chẵn.',
            'tính tổng các phần tử.',
            'có thể tính số phần tử của mảng tĩnh một chiều a.',
            'sắp xếp mảng tăng dần.',
          ],
          correct: 2,
          explain: 'có thể tính số phần tử của mảng tĩnh một chiều a.',
        },
        {
          q: 'Lựa chọn nào mô tả chính xác sizeof(a)/sizeof(a[0])?',
          a: [
            'sắp xếp mảng tăng dần.',
            'có thể tính số phần tử của mảng tĩnh một chiều a.',
            'đếm số phần tử chẵn.',
            'tính tổng các phần tử.',
          ],
          correct: 1,
          explain: 'có thể tính số phần tử của mảng tĩnh một chiều a.',
        },
        {
          q: 'Kiến thức nào sau đây phù hợp với sizeof(a)/sizeof(a[0])?',
          a: [
            'có thể tính số phần tử của mảng tĩnh một chiều a.',
            'tính tổng các phần tử.',
            'sắp xếp mảng tăng dần.',
            'đếm số phần tử chẵn.',
          ],
          correct: 0,
          explain: 'có thể tính số phần tử của mảng tĩnh một chiều a.',
        },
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
        <div class="question-meta">KIẾN THỨC C++ <span>+5 sát thương khi đúng</span></div>
        <h2>${esc(q.q)}</h2>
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
    if (bossHP <= 20) {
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
