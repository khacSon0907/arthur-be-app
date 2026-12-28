# ARTHURAPP – TÀI LIỆU MÔ TẢ NGHIỆP VỤ HỆ THỐNG

## 1. Tổng quan dự án

**Tên dự án:** ArthurApp

**Loại hệ thống:** Ứng dụng học tiếng Anh cá nhân trên nền tảng Web App/PWA, ưu tiên trải nghiệm sử dụng trên điện thoại.

**Mục tiêu:** Xây dựng một ứng dụng giúp người dùng học tiếng Anh mỗi ngày thông qua việc học từ vựng, ghi nhớ từ đã học, làm bài kiểm tra, luyện nghe và luyện phát âm.

ArthurApp không đơn thuần là một từ điển. Hệ thống cần quản lý toàn bộ quá trình học tập của người dùng, từ lúc tiếp nhận từ vựng mới cho đến khi ghi nhớ và sử dụng được từ đó.

### 1.1. Đối tượng sử dụng

- Người mới bắt đầu học tiếng Anh.
- Người muốn mở rộng vốn từ vựng.
- Người đang chuẩn bị thi TOEIC hoặc các chứng chỉ tiếng Anh.
- Người muốn cải thiện khả năng nghe và phát âm.

### 1.2. Nguyên tắc thiết kế

1. Mỗi ngày người dùng đều có thể bắt đầu một buổi học mới.
2. Từ mới và từ ôn tập phải được phân biệt rõ ràng.
3. Hệ thống phải ghi nhận lịch sử học tập của từng từ.
4. Người dùng có thể học theo lộ trình hoặc chủ đề.
5. Việc học phải kết hợp đọc, nghe, ghi nhớ và thực hành.
6. Mọi tiến độ học tập phải được lưu trữ để thống kê lâu dài.
7. Giao diện ưu tiên điện thoại, thao tác đơn giản và dễ sử dụng.

---

## 2. Quy trình học tập tổng thể

Một ngày học của người dùng bao gồm các giai đoạn:

1. Mở ứng dụng và xem tổng quan tiến độ.
2. Nhận danh sách từ vựng mới trong ngày.
3. Học từng từ vựng.
4. Nghe cách phát âm chuẩn.
5. Tự ghi âm và luyện phát âm.
6. Làm bài kiểm tra từ vựng.
7. Ôn tập các từ đã học trước đó.
8. Xem kết quả học tập trong ngày.

Người dùng không bắt buộc phải hoàn thành tất cả hoạt động trong một lần. Hệ thống cần lưu tiến độ để có thể tiếp tục khi người dùng quay lại.

---

## 3. Nghiệp vụ quản lý từ vựng

### 3.1. Thông tin một từ vựng

Mỗi từ vựng trong hệ thống cần có:

- Từ tiếng Anh.
- Phiên âm IPA.
- Loại từ: noun, verb, adjective, adverb...
- Nghĩa tiếng Việt.
- Giải thích bằng tiếng Anh.
- Ví dụ tiếng Anh.
- Bản dịch ví dụ.
- Chủ đề liên quan.
- Cấp độ: A1, A2, B1, B2, C1, C2.
- Độ khó.
- Hình ảnh minh họa (nếu có).
- Trạng thái hoạt động.

Một từ có thể có nhiều nghĩa, nhiều ví dụ và nhiều cách phát âm.

### 3.2. Phát âm từ vựng

Người dùng có thể:

- Nghe phát âm tiếng Anh - Mỹ (US).
- Nghe phát âm tiếng Anh - Anh (UK).
- Nghe lại nhiều lần.
- Điều chỉnh tốc độ phát âm nếu hệ thống hỗ trợ.
- Xem phiên âm IPA.

Mỗi bản ghi âm mẫu cần xác định giọng đọc, nguồn âm thanh và loại phát âm tương ứng.

### 3.3. Phân loại từ vựng

Hệ thống hỗ trợ phân loại theo:

- Trình độ tiếng Anh.
- Chủ đề: Family, Education, Work, Food, Travel...
- Loại từ.
- Bộ từ vựng.
- Mục tiêu học tập: giao tiếp, TOEIC, IELTS...

Người dùng có thể chọn chủ đề muốn học hoặc sử dụng lộ trình được hệ thống đề xuất.

---

## 4. Nghiệp vụ học từ mới hằng ngày

### 4.1. Thiết lập mục tiêu học tập

Khi bắt đầu sử dụng ứng dụng, người dùng có thể thiết lập:

- Số từ mới muốn học mỗi ngày.
- Trình độ tiếng Anh hiện tại.
- Mục tiêu học tập.
- Chủ đề yêu thích.
- Giờ nhắc nhở học tập.
- Múi giờ sử dụng.

Số lượng từ mới mỗi ngày có thể được thay đổi trong phần cài đặt.

### 4.2. Tạo danh sách từ mới mỗi ngày

Hệ thống tự động tạo danh sách từ vựng mới theo mục tiêu của người dùng.

Ví dụ: Người dùng đặt mục tiêu học 20 từ mới/ngày.

Ngày thứ nhất:
- Hệ thống phân bổ 20 từ mới.
- Người dùng bắt đầu học.
- Hệ thống ghi nhận từng từ đã học.

Ngày thứ hai:
- Hệ thống tiếp tục phân bổ 20 từ mới.
- Đồng thời đề xuất ôn tập các từ đã học ngày thứ nhất.

Ngày thứ ba:
- Tiếp tục học từ mới.
- Ôn tập các từ đến hạn từ ngày thứ nhất và thứ hai.

**Quy tắc quan trọng:**

- Một từ chỉ được tính là từ mới một lần đối với mỗi người dùng.
- Một từ đã học trước đó nếu xuất hiện trong buổi ôn tập thì không được tính là từ mới.
- Không phân bổ trùng từ mới cho cùng một người dùng.
- Nếu người dùng chưa hoàn thành bài học hôm trước, hệ thống cần lưu lại tiến độ.
- Không tự động xóa các từ chưa hoàn thành khi sang ngày mới.

### 4.3. Giao diện học một từ

Khi mở một từ vựng, người dùng nhìn thấy:

1. Từ tiếng Anh.
2. Phiên âm IPA.
3. Nút nghe phát âm.
4. Loại từ.
5. Nghĩa tiếng Việt.
6. Giải thích tiếng Anh.
7. Ví dụ sử dụng.
8. Bản dịch ví dụ.
9. Nút đánh dấu đã hiểu.
10. Nút chuyển sang từ tiếp theo.

Hệ thống ghi nhận thời điểm người dùng bắt đầu học và hoàn thành từng từ.

---

## 5. Nghiệp vụ quản lý tiến độ từng từ

Mỗi người dùng cần có tiến độ riêng cho từng từ vựng.

Ví dụ:

| Từ vựng | Trạng thái | Số lần ôn | Kết quả gần nhất |
|---|---|---:|---|
| Apple | Đã ghi nhớ | 4 | Đúng |
| Beautiful | Đang học | 2 | Sai |
| Improve | Cần ôn tập | 3 | Đúng |
| Environment | Chưa vững | 1 | Sai |

Các trạng thái đề xuất:

- NEW: Chưa học.
- LEARNING: Đang học.
- REVIEW: Đang cần ôn tập.
- MASTERED: Đã ghi nhớ.
- SUSPENDED: Tạm ngưng học.

Trạng thái cần được cập nhật dựa trên lịch sử học tập và kết quả ôn tập, không chỉ dựa vào việc người dùng nhấn nút đã học.

---

## 6. Nghiệp vụ ôn tập từ vựng (Spaced Repetition)

Đây là chức năng quan trọng giúp người dùng ghi nhớ từ vựng lâu dài.

### 6.1. Nguyên tắc

Hệ thống xác định thời điểm cần ôn tập dựa trên:

- Thời gian học từ lần trước.
- Số lần trả lời đúng.
- Số lần trả lời sai.
- Mức độ khó mà người dùng đánh giá.
- Lịch sử ghi nhớ từ.

### 6.2. Lịch ôn tập tham khảo

Ví dụ:

| Lần học | Thời điểm ôn tập |
|---|---|
| Lần đầu | Ngày 1 |
| Lần 2 | Sau 1 ngày |
| Lần 3 | Sau 3 ngày |
| Lần 4 | Sau 7 ngày |
| Lần 5 | Sau 14 ngày |
| Lần 6 | Sau 30 ngày |

Đây chỉ là lịch mặc định tham khảo. Hệ thống cần điều chỉnh theo kết quả thực tế.

### 6.3. Quy tắc điều chỉnh

- Trả lời sai: đưa từ vào danh sách cần ôn lại sớm.
- Trả lời đúng nhưng khó nhớ: đặt lịch ôn gần hơn.
- Trả lời đúng và dễ nhớ: tăng khoảng cách ôn tập.
- Từ đã ghi nhớ vẫn có thể được đưa vào lịch ôn định kỳ.

### 6.4. Danh sách ôn tập

Mỗi ngày, người dùng có thể xem:

- Tổng số từ đến hạn ôn.
- Danh sách từ cần ôn.
- Số từ quá hạn.
- Số từ đã ôn xong.
- Kết quả ôn tập.

Hệ thống phải phân biệt rõ học từ mới và ôn tập từ cũ.

---

## 7. Nghiệp vụ kiểm tra từ vựng (Quiz)

Sau khi học từ mới hoặc ôn tập, người dùng có thể làm bài kiểm tra.

### 7.1. Các dạng câu hỏi

**Dạng 1: Tiếng Anh → Tiếng Việt**

Ví dụ:

Question: Apple có nghĩa là gì?

A. Quả cam  
B. Quả táo  
C. Quả chuối  
D. Quả nho

**Dạng 2: Tiếng Việt → Tiếng Anh**

Question: Từ tiếng Anh nào có nghĩa là "Quả táo"?

A. Orange  
B. Apple  
C. Banana  
D. Grape

**Dạng 3: Điền từ còn thiếu**

Question: I eat an ______ every morning.

**Dạng 4: Nghe và chọn từ**

- Hệ thống phát âm thanh.
- Người dùng nghe.
- Chọn từ tương ứng.

**Dạng 5: Nghe và nhập từ**

- Hệ thống phát âm thanh.
- Người dùng nhập từ nghe được.

**Dạng 6: Chọn cách phát âm hoặc nhận diện từ**

Người dùng nghe các từ hoặc âm thanh và chọn đáp án phù hợp.

### 7.2. Quy tắc làm bài

- Mỗi câu hỏi có đáp án đúng.
- Có thể có nhiều đáp án lựa chọn.
- Hệ thống ghi nhận đáp án người dùng chọn.
- Hệ thống chấm điểm.
- Người dùng được xem đáp án đúng sau khi trả lời hoặc khi hoàn thành bài.
- Có thể làm lại bài kiểm tra.
- Mỗi lần làm lại phải tạo một lượt kiểm tra riêng.

### 7.3. Kết quả kiểm tra

Sau khi hoàn thành, hệ thống hiển thị:

- Tổng số câu hỏi.
- Số câu đúng.
- Số câu sai.
- Điểm số.
- Tỷ lệ chính xác.
- Thời gian hoàn thành.
- Danh sách câu trả lời sai.
- Gợi ý từ vựng cần ôn tập.

Kết quả kiểm tra phải được lưu lại để phục vụ thống kê.

---

## 8. Nghiệp vụ luyện phát âm

Đây là chức năng giúp người dùng không chỉ biết nghĩa mà còn có thể phát âm từ vựng.

### 8.1. Quy trình luyện phát âm

1. Người dùng mở một từ vựng.
2. Hệ thống hiển thị từ và IPA.
3. Người dùng nghe âm thanh mẫu.
4. Người dùng nhấn nút ghi âm.
5. Người dùng phát âm từ tiếng Anh.
6. Người dùng kết thúc ghi âm.
7. Hệ thống gửi bản ghi âm đến dịch vụ đánh giá phát âm.
8. Hệ thống nhận kết quả đánh giá.
9. Hiển thị điểm số và nhận xét.

### 8.2. Thông tin kết quả

Có thể đánh giá:

- Điểm phát âm tổng thể.
- Độ chính xác của từ.
- Mức độ rõ ràng.
- Độ chính xác của từng âm hoặc âm tiết nếu dịch vụ hỗ trợ.
- Những âm người dùng cần luyện tập.

Người dùng có thể nghe lại bản ghi âm của chính mình và thử lại nhiều lần.

### 8.3. Lưu lịch sử

Mỗi lần luyện phát âm cần được lưu thành một bản ghi riêng, gồm:

- Người dùng.
- Từ vựng.
- File ghi âm.
- Thời điểm ghi âm.
- Điểm đánh giá.
- Kết quả nhận xét.
- Dịch vụ hoặc phiên bản mô hình đánh giá.

Lưu ý: Không được giả định hệ thống tự đánh giá phát âm chính xác chỉ bằng việc ghi âm. Cần tích hợp dịch vụ Speech Assessment hoặc Speech Recognition có hỗ trợ đánh giá phát âm.

---

## 9. Nghiệp vụ thống kê học tập

Đây là chức năng quan trọng để người dùng theo dõi quá trình tiến bộ.

### 9.1. Thống kê theo ngày

Ví dụ:

| Ngày | Từ mới | Từ ôn tập | Câu đúng | Câu sai | Điểm |
|---|---:|---:|---:|---:|---:|
| Day 1 | 20 | 0 | 18 | 2 | 90% |
| Day 2 | 20 | 20 | 35 | 5 | 87.5% |
| Day 3 | 20 | 15 | 30 | 5 | 85.7% |
| Day 4 | 20 | 25 | 40 | 5 | 88.9% |

Số liệu trên chỉ là ví dụ minh họa.

### 9.2. Thống kê tổng quan

Người dùng có thể xem:

- Tổng số từ mới đã học.
- Tổng số từ đã ôn tập.
- Tổng số từ đã ghi nhớ.
- Tổng số bài kiểm tra.
- Điểm trung bình.
- Tỷ lệ trả lời đúng.
- Tổng thời gian học.
- Số ngày học liên tiếp.
- Tiến độ theo tuần, tháng và năm.

### 9.3. Biểu đồ tiến độ

Hệ thống có thể hiển thị:

- Biểu đồ số từ mới theo ngày.
- Biểu đồ số từ ôn tập theo ngày.
- Biểu đồ điểm kiểm tra.
- Biểu đồ thời gian học.
- Biểu đồ số từ đã ghi nhớ.

### 9.4. Quy tắc tính thống kê

- Từ mới chỉ được tính khi người dùng thực sự bắt đầu hoặc hoàn thành việc học theo quy tắc được thống nhất.
- Từ ôn tập không được tính là từ mới.
- Một từ được ôn nhiều lần trong ngày có thể tính thành nhiều lượt ôn, nhưng không được tăng số từ mới.
- Một từ chỉ được tính một lần trong tổng số từ mới duy nhất của người dùng.
- Ngày học được xác định theo múi giờ của người dùng.
- Lịch sử phải được lưu để có thể tính toán lại thống kê khi cần.

---

## 10. Nghiệp vụ lịch sử học tập

Người dùng có thể xem lại lịch sử học tập theo ngày.

Ví dụ:

**Ngày 1 – 28/12/2026**
- Học mới: 20 từ.
- Ôn tập: 0 từ.
- Hoàn thành: 20/20 từ.
- Quiz: 90%.
- Thời gian học: 25 phút.

**Ngày 2 – 29/12/2026**
- Học mới: 20 từ.
- Ôn tập: 20 từ.
- Hoàn thành: 40/40 hoạt động.
- Quiz: 87.5%.
- Thời gian học: 35 phút.

Khi nhấn vào một ngày, người dùng có thể xem:

- Danh sách từ mới.
- Danh sách từ đã ôn.
- Các bài kiểm tra.
- Kết quả từng câu.
- Lịch sử luyện phát âm.
- Thời gian học.

---

## 11. Nghiệp vụ nhắc nhở học tập

Hệ thống hỗ trợ nhắc người dùng học mỗi ngày.

Các chức năng:

- Thiết lập giờ nhắc học.
- Bật/tắt thông báo.
- Nhắc khi chưa hoàn thành mục tiêu trong ngày.
- Nhắc khi có từ vựng đến hạn ôn tập.
- Thông báo tiến độ học tập.

Có thể triển khai thông báo trên trình duyệt hoặc PWA ở giai đoạn sau.

---

## 12. Nghiệp vụ tài khoản người dùng

Hệ thống cần hỗ trợ:

- Đăng ký tài khoản.
- Đăng nhập.
- Đăng xuất.
- Quên mật khẩu.
- Đổi mật khẩu.
- Cập nhật hồ sơ cá nhân.
- Thiết lập mục tiêu học tập.
- Thiết lập múi giờ.
- Thiết lập giọng phát âm US/UK.
- Thiết lập ngôn ngữ giao diện.

Mỗi người dùng có dữ liệu học tập độc lập. Người dùng không được truy cập tiến độ, lịch sử hoặc dữ liệu cá nhân của người khác.

---

## 13. Nghiệp vụ quản trị hệ thống

Nếu triển khai khu vực quản trị, ADMIN có thể:

- Quản lý tài khoản người dùng.
- Quản lý từ vựng.
- Thêm, sửa, xóa hoặc ẩn từ vựng.
- Quản lý chủ đề.
- Quản lý cấp độ tiếng Anh.
- Quản lý ví dụ và bản dịch.
- Quản lý file âm thanh.
- Quản lý bộ câu hỏi và bài kiểm tra.
- Theo dõi thống kê tổng quan của hệ thống.

Dữ liệu từ vựng nên được quản lý tập trung để nhiều người dùng có thể sử dụng chung, trong khi tiến độ học tập vẫn được lưu riêng theo từng tài khoản.

---

## 14. Quy tắc nghiệp vụ quan trọng

1. Một từ vựng trong kho dữ liệu có định danh duy nhất.
2. Một người dùng không được nhận cùng một từ làm từ mới nhiều lần.
3. Một từ có thể được học bởi nhiều người dùng.
4. Tiến độ của từng người dùng đối với cùng một từ phải độc lập.
5. Học từ mới và ôn tập là hai hoạt động khác nhau.
6. Kết quả quiz phải được lưu theo từng lần làm bài.
7. Lịch sử luyện phát âm phải độc lập với lịch sử làm quiz.
8. Mọi hoạt động học tập cần có thời điểm bắt đầu và kết thúc phù hợp.
9. Thống kê ngày phải tuân theo múi giờ người dùng.
10. Hệ thống phải hỗ trợ người dùng tiếp tục bài học chưa hoàn thành.
11. Không được đánh dấu một từ đã ghi nhớ chỉ vì người dùng đã xem từ đó.
12. Trạng thái ghi nhớ phải được đánh giá dựa trên kết quả học và ôn tập.
13. Dữ liệu lịch sử không bị ghi đè khi người dùng làm lại quiz hoặc luyện phát âm.
14. Việc thay đổi mục tiêu học tập không được làm mất lịch sử trước đó.

---

## 15. Yêu cầu phi chức năng

### Hiệu năng
- API phản hồi nhanh đối với các thao tác thông thường.
- Truy vấn thống kê cần được tối ưu.
- Hỗ trợ phân trang đối với lịch sử học tập và danh sách từ vựng.

### Bảo mật
- Xác thực và phân quyền.
- Kiểm tra quyền truy cập dữ liệu theo người dùng.
- Bảo vệ API.
- Không lưu mật khẩu dưới dạng văn bản thuần.
- Hạn chế quyền truy cập file ghi âm cá nhân.

### Khả năng mở rộng
- Có thể thêm nhiều dạng câu hỏi.
- Có thể bổ sung AI hỗ trợ giải thích từ vựng.
- Có thể bổ sung chatbot luyện hội thoại.
- Có thể thêm nhiều ngôn ngữ.
- Có thể tích hợp thêm dịch vụ đánh giá phát âm.

### Khả năng sử dụng
- Responsive, ưu tiên điện thoại.
- Có thể cài đặt dưới dạng PWA.
- Giao diện đơn giản, dễ thao tác.
- Hỗ trợ trạng thái loading, lỗi mạng và đồng bộ dữ liệu.

---

## 16. Công nghệ dự kiến

Đây là định hướng công nghệ ban đầu, cần được đánh giá lại trong quá trình thiết kế:

| Thành phần | Công nghệ |
|---|---|
| Frontend | React + TypeScript |
| Backend | NestJS + TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Authentication | JWT |
| Audio Storage | Cloudinary hoặc Object Storage |
| Audio Playback | HTML5 Audio |
| Audio Recording | MediaRecorder API |
| Pronunciation Assessment | Speech Assessment API |
| Deployment | Vercel + Backend Hosting |

---

# 17. YÊU CẦU ĐỐI VỚI CLAUDE – PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG

Dựa trên toàn bộ nghiệp vụ trên, hãy đóng vai trò Senior Software Architect và Senior Database Engineer.

Tôi muốn bạn phân tích và thiết kế hệ thống ArthurApp theo hướng production-ready, nhưng không triển khai quá phức tạp so với quy mô ứng dụng cá nhân ban đầu.

Hãy thực hiện theo thứ tự:

### Giai đoạn 1: Phân tích nghiệp vụ
1. Phân tích toàn bộ nghiệp vụ.
2. Xác định Actor và Use Case.
3. Xác định các luồng nghiệp vụ chính.
4. Xác định Business Rules.
5. Phân biệt rõ MVP và các chức năng mở rộng.
6. Phát hiện các nghiệp vụ còn thiếu hoặc mâu thuẫn.
7. Không tự ý bổ sung nghiệp vụ lớn khi chưa giải thích lý do.

### Giai đoạn 2: Thiết kế cơ sở dữ liệu
Sử dụng PostgreSQL.

Yêu cầu:
1. Xác định đầy đủ các Entity.
2. Xác định Primary Key và Foreign Key.
3. Xác định quan hệ 1-1, 1-N và N-N.
4. Xác định các trường dữ liệu, kiểu dữ liệu và ràng buộc.
5. Thiết kế ERD.
6. Đề xuất Index.
7. Xác định Unique Constraint.
8. Xác định chiến lược lưu lịch sử học tập.
9. Thiết kế cơ chế thống kê theo ngày.
10. Đảm bảo không đếm trùng từ mới.
11. Đảm bảo dữ liệu học tập giữa các người dùng độc lập.
12. Giải thích lý do thiết kế từng nhóm bảng.

Đặc biệt, phải phân biệt:
- Kho từ vựng dùng chung.
- Từ mới được phân bổ cho từng người dùng.
- Từ được ôn tập.
- Tiến độ ghi nhớ từ vựng.
- Lịch sử từng buổi học.
- Lịch sử từng lần làm quiz.
- Lịch sử luyện phát âm.
- Thống kê học tập theo ngày.

### Giai đoạn 3: Thiết kế Backend
Sử dụng NestJS + TypeScript.

Yêu cầu:
- Đề xuất kiến trúc module.
- Xác định trách nhiệm từng module.
- Thiết kế DTO.
- Thiết kế API RESTful.
- Xác định Request/Response.
- Thiết kế validation.
- Thiết kế Authentication và Authorization.
- Xử lý transaction.
- Xử lý lỗi.
- Đề xuất cơ chế background job khi thực sự cần thiết.

### Giai đoạn 4: Thiết kế Frontend
Sử dụng React + TypeScript.

Đề xuất:
- Cấu trúc màn hình.
- Luồng điều hướng.
- Các component chính.
- Quản lý trạng thái.
- Tích hợp Audio Playback.
- Tích hợp ghi âm.
- Hiển thị thống kê.
- Thiết kế giao diện ưu tiên mobile.

### Giai đoạn 5: Thiết kế thuật toán học tập
Phân tích chi tiết:
- Thuật toán phân bổ từ mới.
- Thuật toán chống trùng từ mới.
- Thuật toán ôn tập Spaced Repetition.
- Cách cập nhật trạng thái ghi nhớ.
- Cách tính thống kê theo ngày.
- Cách xử lý người dùng bỏ lỡ một ngày học.
- Cách xử lý người dùng học nhiều lần trong một ngày.

### Giai đoạn 6: Kết quả đầu ra

Hãy cung cấp lần lượt:

1. Tài liệu phân tích nghiệp vụ.
2. Danh sách Use Case.
3. Sơ đồ luồng nghiệp vụ.
4. ERD.
5. Danh sách bảng PostgreSQL.
6. SQL DDL tạo bảng.
7. Prisma Schema.
8. Kiến trúc Backend.
9. Danh sách API.
10. Cấu trúc thư mục Frontend và Backend.
11. Các thuật toán cốt lõi.
12. Kế hoạch triển khai theo từng giai đoạn.

**QUY TẮC LÀM VIỆC:**

- Không viết code ngay lập tức.
- Phân tích nghiệp vụ và chốt thiết kế trước.
- Không tạo bảng trùng lặp hoặc không có mục đích rõ ràng.
- Không sử dụng microservices nếu chưa có lý do thực tế.
- Ưu tiên Modular Monolith cho Backend.
- Áp dụng nguyên tắc SOLID và Separation of Concerns.
- Thiết kế có khả năng mở rộng nhưng tránh over-engineering.
- Giải thích bằng tiếng Việt, có ví dụ cụ thể.
- Khi có nhiều phương án, hãy so sánh ưu và nhược điểm rồi đề xuất một phương án.
- Không tự giả định những nghiệp vụ chưa được xác định. Hãy liệt kê câu hỏi cần tôi xác nhận.
- Chia quá trình thiết kế thành từng giai đoạn và chờ tôi xác nhận trước khi chuyển sang giai đoạn tiếp theo.

**Mục tiêu cuối cùng:** Có một bản thiết kế nghiệp vụ, database và kiến trúc hệ thống đủ rõ ràng để bắt đầu phát triển ArthurApp một cách bài bản.