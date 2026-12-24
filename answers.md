# Phan tich lech spec va ke hoach

| STT | Thao tac | Spec noi | Web lam | Loai | Muc nguy hiem | Xu ly |
|---|---|---|---|---|---|---|
|1|Dat 1 tuan|Pham vi 2-12 tuan, 1 la khong lap|Nhan 1 tuan|spec sai|thap|Bo sung spec, chap nhan 1 tuan|
|2|Dat chuoi 2-12 tuan|Tao cung thu va gio moi tuan|Tao du buoi|dung|thap|Giu nguyen|
|3|Nhap 13 tuan|Toi da 12|Nhan 13|code sai|cao|Da chan 1-12 o backend va frontend|
|4|Co tuan trung|Bao loi, khong tao mot phan|Bao loi|dung|cao|Giu mac dinh tu choi toan bo|
|5|Chi dat tuan con trong|Spec chua noi|Khong co lua chon|spec khong noi|trung binh|Bo sung spec va nut lua chon|
|6|Huy mot buoi|Ghi cancelled_at, khong xoa dong|Huy dung mot dong|dung|cao|Giu nguyen|
|7|Huy cac buoi con lai|Spec chua noi moc bat dau|Huy ca chuoi|code sai|cao|Huy tu buoi dang chon tro di|
|8|Doi gio mot buoi|Spec chua noi giu chuoi|Co the mat series_id|code sai|trung binh|Huy dong cu, tao dong moi va giu series_id|
|9|Dat ngay da qua|Spec chua noi|Van nhan|spec khong noi|cao|Bo sung spec va chan ngay qua|
|10|Doi gio gay trung|Spec chua noi|Co the trung|spec khong noi|cao|Bo sung kiem tra xung dot|

## Thu tu sua
1. Chan ngoai 1-12 tuan.
2. Sua huy phan con lai theo moc ngay.
3. Giu series_id khi doi gio.
4. Chot cach xu ly xung dot.
5. Bo sung ngay qua va trung khi doi gio.

## Quyet dinh
Mac dinh trung bat ky tuan nao thi tu choi toan bo. Nguoi dung co the chon chi dat tuan con trong, cac tuan trung nam trong skippedDates. Huy cac buoi con lai la huy tu buoi dang chon tro di. Huy va doi lich dung cancelled_at, khong xoa dong cu.

## Ket qua
Backend da gioi han repeatWeeks 1-12, xu ly clashAction available, huy following theo date >= buoi chon, va truyen lai series_id khi doi gio. Frontend da gioi han 12 tuan va hien lua chon dat cac tuan con trong. Da kiem tra node --check server/index.js. Build frontend da chay thanh cong bang npm run build sau khi cai dependency.

