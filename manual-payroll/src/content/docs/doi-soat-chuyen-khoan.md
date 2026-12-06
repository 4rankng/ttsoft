---
title: Đối soát chuyển khoản
description: Quy trình tải lên kết quả chuyển khoản theo từng dòng, đánh dấu đã trả, từ chối và tải lại, trạng thái file trên Sổ cái.
sidebar:
  label: Đối soát chuyển khoản
---

Đối soát là quá trình xác nhận rằng công ty đã thực sự chuyển lương cho nhân viên trong một Kỳ, bằng cách tải lên kết quả chuyển khoản từ ngân hàng và đối chiếu với bảng công đã duyệt.

## Quy trình

1. **Duyệt bảng công** — giamdoc duyệt bảng công của Kỳ.
2. **Chuyển lương** — công ty tự chuyển tiền cho nhân viên qua ngân hàng.
3. **Tải lên kết quả** — kế toán tải file kết quả chuyển khoản của Kỳ trên trang **Bảng công**, khối **Chuyển khoản ngân hàng**: chọn **Kỳ** (1–4), chọn file .xlsx, bấm **Tải lên và đối soát**. File chuyển khoản gửi ngân hàng cũng xuất từ khối này (nút **Xuất file chuyển khoản**, theo tháng).
4. **Đối chiếu** — hệ thống tự động so sánh danh sách nhân viên và số tiền trong file với bảng công đã duyệt của Kỳ.
5. **Kết quả:**
   - **Khớp:** các bảng công tương ứng được đánh dấu **đã trả** (paid), kèm ngày thanh toán và mã giao dịch ngân hàng. Nhân viên được đưa vào đếm của Kỳ.
   - **Lệch:** hệ thống xử lý **từng dòng** — dòng lỗi không chặn các dòng khác; kết quả hiện ngay dưới form (số dòng thành công + danh sách dòng lỗi kèm lý do). Có ít nhất 1 dòng khớp → file ở trạng thái **Đã xác minh**; chỉ khi toàn bộ dòng lỗi hoặc file sai cấu trúc → **Từ chối** và toàn bộ admin nhận thông báo. Số đếm của Kỳ chỉ tính các dòng đã khớp.

## Đánh dấu đã trả

Khi đối chiếu thành công, bảng công được ghi nhận:

- Trạng thái: đã trả (paid)
- Ngày thanh toán
- Mã giao dịch ngân hàng (mã tham chiếu từ file kết quả)

Chỉ quá trình đối soát mới được ghi các trường này. Không có thao tác thủ công nào đánh dấu đã trả.

## Từ chối và tải lại

- File bị từ chối **không làm thay đổi** số đếm nhân viên của Kỳ. Kỳ giữ trạng thái chờ file hợp lệ.
- Admin nhận thông báo đẩy khi có file bị từ chối.
- Công ty sửa file và tải lại. Mỗi lần tải lại chạy lại toàn bộ quá trình đối chiếu.
- File đã tải trước đó được nhận diện bằng mã băm nội dung — tải lại cùng một file không tạo bản ghi trùng lặp.

## Trạng thái file đối soát

Mỗi file kết quả chuyển khoản hiển thị một trạng thái trên trang **Sổ cái**:

| Trạng thái | Ý nghĩa |
|---|---|
| Chờ xử lý | File đã được tải lên, đang chờ hệ thống xử lý. |
| Đã xác minh | Có ít nhất một dòng khớp với bảng công đã duyệt. |
| Từ chối | Toàn bộ dòng lỗi hoặc file sai cấu trúc; cần sửa và tải lại. |
