# Kiểm thử ngày 25/12/2026

Chạy Chrome với Vite và API thật trên bản sao dùng SQLite mới, có 3 lịch mẫu. [Build thành công](build.txt). Để thử lại trên bản sao sạch, chạy `npm ci`, mở hai terminal chạy `npm run server` và `npm run dev`, vào http://localhost:5190. Chạy `npm run show:bookings` ở terminal thứ ba sau từng bước. Đọc cột id, không dùng chỉ số ngoài cùng. UUID và thời điểm hủy sẽ khác.

| Thử | Ảnh và dữ liệu | Kết quả |
|---|---|---|
|Mở trang, nhập 13 tuần|[Trang phòng](booking-home.png), [nhập 13](13.png), [API](api.txt)|Đủ Sen, Trúc, Mai. Chrome báo rangeOverflow, API trả 400 cho 0, 13 và 2.5 tuần.|
|Nam đặt Giao ban ở Sen từ 04/01/2027, 09–10h, 3 tuần|[Chọn hủy tuần 2](before.png), [show:bookings trước](before.txt)|id 4–6 cùng chuỗi, đều còn hiệu lực.|
|Chọn Hủy các buổi còn lại|[Sau hủy](after.png), [show:bookings sau](after.txt)|Chỉ id 5, 6 có dấu hủy. id 4 vẫn hiện.|
|Đặt Sen 08/02/2027 rồi đặt 3 tuần từ 01/02 cùng giờ|[Hai lựa chọn](busy.png), [sau Thôi](stop.txt)|Chỉ có lịch bận id 7 trong tháng 2.|
|Gửi lại và chọn tuần trống|[Xác nhận](free.png), [show:bookings cuối](final.txt)|id 8, 9 vào 01 và 15/02.|
|Linh đặt Trúc 12 tuần từ 01/03, đổi giờ buổi đầu và hủy riêng buổi hai|[API](api.txt), [dữ liệu cuối](final.txt)|id 10–21. Đổi sang 10–12h trùng id 22 trả 409. Đổi sang 11–12h tạo id 23 cùng chuỗi. id 10 và 11 hủy mềm, 12–21 còn. Ngày 01/01/2020 bị từ chối.|
