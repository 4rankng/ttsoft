---
title: Lịch sử trả lương
description: Sổ tra cứu các khoản đã chuyển cho nhân viên — bộ lọc, dải tổng hợp, cột bảng dữ liệu, xuất Excel và nguồn dữ liệu.
sidebar:
  label: Lịch sử trả lương — chi tiết
---

Lịch sử trả lương là sổ theo dõi các khoản đã chuyển cho nhân viên, dựa trên kết quả chuyển khoản đã đối chiếu. Đây là trang tra cứu cho admin, ketoan, giamdoc và quanly.

## Bộ lọc

- **Tháng** (định dạng YYYY-MM, mặc định tháng hiện tại).
- **Kỳ** (Kỳ 1–4).
- **Tìm kiếm** theo tên nhân viên, CCCD, mã chuyển khoản, hoặc mã giao dịch ngân hàng.

## Dải tổng hợp

Hiển thị trên đầu trang:

- Tổng số tiền đã chuyển (VND)
- Số bút toán ngân hàng
- Số nhân viên

## Bảng dữ liệu

Mỗi dòng là một bút toán chuyển khoản:

| Cột | Nội dung |
|---|---|
| STT | Số thứ tự |
| Nhân viên | Tên, CCCD, dự án |
| Kỳ thanh toán | Khoảng ngày + nhãn Kỳ N |
| Ngày thanh toán | Ngày thực hiện chuyển khoản |
| Ghi chú CK | Ghi chú chuyển khoản |
| Mã GD ngân hàng | Mã giao dịch từ ngân hàng |
| Thời gian xử lý | Thời điểm hệ thống ghi nhận |
| Số tiền | Số tiền chuyển |

## Giao diện

- **Desktop:** bảng sổ cái, một dòng mỗi bút toán.
- **Mobile:** khối dày đặc đủ thông tin, không ẩn dữ liệu.
- Phân trang 50 dòng mỗi trang.
- Trang trống (chưa có dữ liệu) có nút dẫn sang **Bảng công** để tải kết quả chuyển khoản.

## Xuất Excel

Xuất theo mẫu: mỗi dự án một sheet với các cột STT | Nhân viên | CCCD | Vị trí | Số tiền | Ngày thanh toán.

## Nguồn dữ liệu

Chỉ hiển thị các bút toán đã được đối chiếu khớp. Bảng công chưa có bằng chứng chuyển khoản không xuất hiện ở đây.
