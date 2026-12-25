# Nhật ký giao việc

## 1. Lời giao đã dùng

Các dòng dưới trích nguyên văn từng phần của cùng lượt yêu cầu sửa bài ngày 25/12/2026. Bản cũ không lưu hội thoại nên không dựng lại lời giao cũ.

| Lần | Lời giao (chép nguyên văn) | Agent trả về gì | Bạn kiểm thế nào |
|---|---|---|---|
|1a|bài 11 bạn làm chưa đạt này|Đối chiếu nhận xét với repo, phát hiện bảng trống và ảnh lỗi|So `ai-log.md` với mẫu và kiểm tra lại trang phòng trên Chrome|
|1b|Tự lập tình huống từ từng câu trong spec và thử.|Bảng trong answers.md, bổ sung nút Thôi và bỏ lựa chọn cũ khi sửa form|Thử 3 tuần trùng tuần giữa, bấm Thôi rồi đặt lại. So stop.txt với final.txt|
|1c|Thử thêm các tình huống spec không nói tới (ngày đã qua, đổi giờ một buổi trong chuỗi, ...).|Kết quả API ngày cũ, đổi trùng và đổi thành công|Đọc mã 400, 409, 200 trong api.txt và so mã chuỗi dòng 10, 23|
|1d|Lập plan, cho agent sửa và thử lại. Nhớ xem dữ liệu bằng npm run show:bookings.|Ảnh và bốn lần xuất dữ liệu SQLite|Đối chiếu dòng 4–6 trước và sau khi hủy từ tuần hai|

## 2. Quyết định đã chốt

| Tình huống | Bạn chọn | Lý do |
|---|---|---|
|Hủy phần còn lại|Tính cả buổi được chọn, giữ các ngày trước|Bảo toàn lịch sử họp|
|Trùng một phần|Chờ xác nhận, cho phép Thôi|Tránh tạo chuỗi thiếu ngoài ý muốn|
|Đổi giờ|Kiểm tra trùng trước khi hủy mềm và thêm dòng cùng chuỗi|Nếu bị từ chối vẫn giữ lịch cũ|

## 3. Một chỗ agent làm lệch, làm thiếu hoặc tự đoán

- Lệch gì — Bản nộp trước ghi đã xử lý trùng nhưng thiếu nút Thôi. Ảnh trang phòng báo lỗi, README còn ghi chưa cài thư viện.
- Phát hiện bằng cách nào — So mục hành vi 2 với BookingForm.jsx, đọc README và chạy build.
- Đã xử lý và kiểm lại ra sao — Thêm Thôi, chạy cả API và Vite. Chrome tải đủ ba phòng. Sau Thôi chưa có dòng Kế hoạch, sau xác nhận có đúng hai dòng 8 và 9. Lưu build.txt cùng ảnh mới.
