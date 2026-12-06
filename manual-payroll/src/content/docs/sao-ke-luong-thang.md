---
title: Sao kê lương tháng
description: Sao kê lương tháng theo từng dự án và Kỳ — nội dung file Excel, cột kỳ lương tháng, gửi email và người nhận.
sidebar:
  label: Sao kê lương tháng
---

Sao kê lương tháng là bảng tổng hợp kết quả trả lương của một tháng, theo từng dự án và từng Kỳ, dùng cho công ty đối chiếu nội bộ và lưu trữ. Sao kê chọn theo tháng (ví dụ tháng 11). Không có sao kê theo tuần.

## Ai được dùng

- **ketoan** và **giamdoc** được xuất sao kê, gửi sao kê qua email, và sửa danh sách người nhận.
- Các vai trò khác không truy cập chức năng này.

## Nội dung file Excel

File sao kê bao gồm:

### Sheet Summary (Tóm tắt)
Bảng **Chi tiết giao dịch** gồm các cột:

| STT | Kỳ lương tháng (từ – đến) | Dự án | Số tiền |

### Sheet từng dự án
Mỗi dự án một sheet, gồm:

- Tên dự án
- Tổng nhân viên
- Kỳ lương tháng (cửa sổ Kỳ, ví dụ 01/11 → 07/11 — Kỳ 1)
- Tổng tiền
- Chi tiết từng nhân viên: STT | Họ tên | CCCD | Dự án | Số tiền | Ngày trả

### Sheet INTERNAL
Danh sách mã bảng công (timesheet id) liên quan — dùng cho đối chiếu nội bộ.

## Những gì KHÔNG có trong sao kê

- **Không có phí dịch vụ.** Trong mô hình subscription, công ty tự trả lương cho nhân viên; nền tảng không giải ngân nên không có phí dịch vụ phần trăm.
- **Không có khối tài khoản thụ hưởng.** Nền tảng không giữ tài khoản ngân hàng.
- **Không có khối giới hạn dịch vụ, tổng tiền đã ứng, hay thông tin chuyển khoản.**

## Cột "Kỳ lương tháng"

Dùng cửa sổ kỳ lương của từng dự án (ví dụ dự án chốt ngày 21: 21/10 → 20/11), không dùng cửa sổ Kỳ chung của nền tảng. Mỗi dòng giao dịch ghi cửa sổ kỳ lương của dự án mà khoản trả đó thuộc về.

## Gửi sao kê qua email

- Gửi **thủ công** từ trang Sổ cái. Không có lịch gửi tự động.
- Quy trình: chọn **tháng** → bấm **Email Sao Kê**.
- Tiêu đề email mẫu: *Sao kê thanh toán lương – Tháng MM/YYYY*.
- Thân email chỉ gồm bảng Chi tiết giao dịch (STT | Kỳ lương tháng từ–đến | Dự án | Số tiền) và dòng dẫn đến file đính kèm.

## Người nhận email

- Danh sách người nhận **To** (bắt buộc, ít nhất 1) và **CC** (tùy chọn) được lưu trong hệ thống.
- Lần gửi sau, hộp thoại được điền sẵn danh sách từ lần gửi trước.
- **ketoan** và **giamdoc** đều được sửa danh sách người nhận.
