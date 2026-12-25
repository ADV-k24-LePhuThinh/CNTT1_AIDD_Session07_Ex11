# Bài 11 – Phân tích lịch lặp hằng tuần

Cột Web làm ghi nhận từ bài cũ, riêng 11–13 là phát hiện khi rà lại mã. Spec hiện tại đã bổ sung các quyết định. Không có bản chạy gốc để tái hiện toàn bộ lỗi cũ. Các dòng đúng là ca đối chứng.

|STT|Thao tác|Spec nói|Web làm|Loại|Mức nguy hiểm|Xử lý|
|---|---|---|---|---|---|---|
|1|Để mặc định 1 tuần|Phạm vi chỉ ghi 2–12 nhưng mặc định 1|Tạo lịch đơn|Spec sai (phạm vi chưa rõ)|Thấp|Tách lịch đơn khỏi chuỗi|
|2|Đặt 3 và 12 tuần|Cùng thứ, giờ, từng thẻ có nhãn|Đủ buổi|Đúng|Thấp|Kiểm tra nhãn và khoảng cách 7 ngày|
|3|Nhập 13 tuần|Tối đa 12|Nhận 13|Code sai|Cao|Chặn ở form và API|
|4|Trùng tuần giữa|Chưa ghi gì, báo ngày|Báo lỗi|Đúng ở bước đầu|Cao|Giữ, kiểm tra DB|
|5|Đặt các tuần trống|Bản phân tích cũ chưa có quy tắc|Thiếu lựa chọn|Spec không nói theo bài cũ|Cao|Chỉ ghi sau xác nhận|
|6|Hủy riêng tuần 2|Chỉ hủy một buổi|Đúng một dòng|Đúng|Cao|Giữ dấu hủy|
|7|Hủy phần còn lại từ tuần 2|Giữ tuần trước|Hủy cả chuỗi|Code sai|Cao|Lọc cùng chuỗi và ngày từ mốc chọn|
|8|Đổi giờ một buổi|Chưa rõ liên kết chuỗi|Có thể mất mã chuỗi|Spec không nói|Cao|Sao chép series_id sang dòng mới|
|9|Đặt ngày cũ|Chưa quy định|Vẫn nhận|Spec không nói|Cao|Từ chối trước khi tạo|
|10|Đổi sang giờ bận|Chưa quy định|Có nguy cơ trùng|Spec không nói|Cao|Trả 409, giữ lịch cũ|
|11|Bỏ qua cảnh báo|Có Thôi|Thiếu nút|Code sai|Thấp|Đóng cảnh báo, không ghi|
|12|Sửa form sau cảnh báo|Chưa rõ hiệu lực xác nhận|Còn nút đặt một phần|Spec không nói|Cao|Xóa cảnh báo và kiểm tra lại|
|13|Trùng hết|Chỉ nêu trùng một phần|Vẫn mời đặt tuần trống|Spec không nói|Thấp|Ẩn lựa chọn vô hiệu|

## Thứ tự xử lý

1. Bảo vệ lịch sử trước (7, 6, 8, 10). So từng id và dấu hủy.
2. Ngăn ghi sai (3, 9, 4, 5, 12). Kiểm tra cả API và giao diện.
3. Làm rõ lựa chọn và phạm vi (11, 13, 1, 2). Build và kiểm tra lại.

## Kết quả

[Ảnh, kết quả API, build và bốn lần chạy npm run show:bookings](evidence/README.md). Khi hủy từ tuần 2, id 4 còn hiệu lực, id 5 và 6 có dấu hủy. Ca 12 mới kiểm tra qua mã nguồn.
