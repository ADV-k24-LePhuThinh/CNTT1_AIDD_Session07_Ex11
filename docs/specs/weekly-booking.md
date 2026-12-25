# Spec: Đặt lịch lặp hằng tuần

## Vấn đề
Họp giao ban tuần nào cũng có mà phải đặt từng tuần.

## Phạm vi
- Làm: đặt chuỗi 2 đến 12 tuần cùng thứ, cùng giờ; hủy một buổi hoặc các buổi còn lại.
- Không làm: chọn nhiều thứ trong tuần; ngày kết thúc; sửa hàng loạt.

## Hành vi
1. Số tuần mặc định 1 (không lặp). Chuỗi lặp từ 2 đến 12 tuần.
2. Một vài tuần bị trùng: chưa đặt gì, liệt kê ngày trùng, cho chọn "Đặt các tuần còn trống" hoặc "Thôi".
3. Mỗi buổi là một thẻ có nhãn "Lặp hằng tuần".
4. "Hủy các buổi còn lại" hủy từ buổi đang chọn về sau; buổi trước đó giữ nguyên.

## Tiêu chí nghiệm thu
1. Đặt 13 tuần bị từ chối.
2. Có lịch ở tuần thứ hai, đặt 3 tuần: thấy ngày trùng và hai lựa chọn; chọn đặt tuần trống thì có 2 buổi.
3. Chuỗi 3 tuần, hủy các buổi còn lại từ tuần 2: tuần 1 còn, tuần 2 và 3 mất.

## Quy tắc bổ sung
- Không được đặt lịch có ngày bắt đầu trước ngày hiện tại.
- Khi hủy các buổi còn lại trên giao diện, các buổi trước buổi đang chọn vẫn được giữ lại.
- Đổi giờ một buổi kiểm tra xung đột và giữ series_id của chuỗi.
- Chọn Thôi không ghi dữ liệu. Sửa thông tin sau cảnh báo phải kiểm tra trùng lại. Nếu trùng toàn bộ thì không cho đặt tuần trống.
- Khi đổi giờ bị trùng, giữ nguyên dòng cũ. Khi thành công, ghi cancelled_at và thêm dòng mới cùng chuỗi.
