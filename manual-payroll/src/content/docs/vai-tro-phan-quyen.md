---
title: Vai trò & phân quyền
description: Năm vai trò của nền tảng Payroll và ma trận quyền trên từng trang — admin, quanly, ketoan, giamdoc, nhanvien.
sidebar:
  label: Vai trò & phân quyền
---

Nền tảng có 5 vai trò. Mỗi vai trò có quyền truy cập và thao tác khác nhau trên từng trang.

## Các vai trò

| Vai trò | Tên hiển thị | Mô tả |
|---|---|---|
| `admin` | Quản trị viên | Toàn quyền: thiết lập hệ thống, cấu hình phí, quản lý người dùng. |
| `quanly` | Quản lý | Quản lý công ty trả lương: dự án, nhân viên, bảng công, lịch sử trả lương. |
| `ketoan` | Kế toán | Đọc rộng: tất cả dự án, tất cả nhân viên, sổ cái, sao kê, lịch sử trả lương. Không duyệt bảng công, không sinh báo cáo phí. |
| `giamdoc` | Giám đốc | Duyệt bảng công, sinh và xuất báo cáo phí, sổ cái, sao kê, quản lý người dùng. |
| `nhanvien` | Nhân viên | Chỉ xem lịch sử trả lương của chính mình (giao diện mobile-first). |

## Ma trận trang × vai trò

| Trang | admin | quanly | ketoan | giamdoc | nhanvien |
|---|---|---|---|---|---|
| Tổng quan — Dashboard insights phí | ✓ | — | ✓ | ✓ | — |
| Tổng quan — Partner | — | ✓ | — | — | — |
| Người dùng | ✓ | — | — | ✓ | — |
| Dự án | — | ✓ | ✓ | ✓ | — |
| Nhân viên | — | ✓ | ✓ | ✓ | — |
| Bảng công | — | ✓ (xem) | ✓ (xem + chuyển khoản) | ✓ (duyệt) | — |
| Lịch sử trả lương | — | ✓ | ✓ | ✓ | — |
| Sổ cái | — | — | ✓ | ✓ | — |
| Thiết lập | ✓ | — | — | — | — |
| Lịch sử trả lương của tôi | — | — | — | — | ✓ |

## Quy tắc phân quyền chi tiết

### admin
- Truy cập trang Thiết lập — vai trò duy nhất được xem và sửa đơn giá phí.
- Quản lý người dùng: tạo, sửa, vô hiệu hóa tài khoản, gán vai trò.
- Xem dashboard insights phí.

### quanly
- Quản lý tự thêm hoặc gỡ bất kỳ dự án nào khỏi phần xem của mình, không cần ai duyệt.
- Thêm một dự án thì tất cả nhân viên của dự án đó đều hiện trong phần xem của Quản lý.
- Gỡ một dự án thì tất cả nhân viên của dự án đó đều không còn hiện trong phần xem của Quản lý.
- Quản lý tự thêm hoặc gỡ bất kỳ nhân viên nào khỏi phần xem của mình, không cần ai duyệt.
- Xem bảng công (xem, không duyệt).
- Xem lịch sử trả lương của công ty.
- Xem dashboard partner: tổng quan nhân sự, số công chờ duyệt, bảng phí theo Kỳ và biểu đồ chi trả.

### ketoan
- Quyền đọc rộng tương đương giamdoc trên dữ liệu: sổ cái, sao kê, lịch sử trả lương.
- Xem tất cả dự án và tất cả nhân viên (chỉ xem), không cần được phân quyền từng dự án.
- Trên trang Bảng công: xuất file chuyển khoản hàng loạt theo tháng và tải lên kết quả chuyển khoản để đối soát (không duyệt công).
- **Không** duyệt bảng công.
- **Không** sinh báo cáo phí cuối tháng.
- **Không** sửa thiết lập hệ thống.
- Được sửa danh sách người nhận email sao kê.

### giamdoc
- Duyệt bảng công (bulk approve).
- Sinh và xuất báo cáo phí cuối tháng.
- Xem dashboard insights phí.
- Quản lý người dùng (full control).
- Được sửa danh sách người nhận email sao kê.

### nhanvien
- Chỉ xem lịch sử trả lương của chính mình.
- Giao diện mobile-first, không truy cập các trang quản trị.
