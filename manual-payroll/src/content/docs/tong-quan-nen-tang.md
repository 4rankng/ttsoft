---
title: Tổng quan nền tảng
description: Nền tảng Payroll Subscription làm gì và không làm gì, chu trình một tháng và đơn vị tính phí theo nhân viên × Kỳ.
sidebar:
  label: Tổng quan nền tảng
---

Nền tảng Payroll Subscription giúp công ty trả lương quản lý bảng công theo Kỳ, đối chiếu kết quả chuyển khoản, và tính phí subscription hàng tháng dựa trên số nhân viên thực trả trong mỗi Kỳ.

## Nền tảng làm gì

- Ghi nhận bảng công (timesheet) của nhân viên theo từng Kỳ.
- Ghi nhận kết quả chuyển khoản mà công ty tự thực hiện qua ngân hàng.
- Đối chiếu kết quả chuyển khoản với bảng công đã duyệt.
- Đếm số nhân viên distinct (theo CCCD) được trả lương trong mỗi Kỳ.
- Tính phí subscription = tổng số nhân viên × Kỳ × đơn giá.
- Sinh báo cáo phí cuối tháng để công ty thanh toán phí dịch vụ.
- Sinh sao kê lương tháng để công ty đối chiếu nội bộ.

## Nền tảng KHÔNG làm gì

- **Không chuyển tiền lương.** Công ty tự chuyển tiền cho nhân viên từ tài khoản ngân hàng của mình.
- **Không giữ tiền.** Nền tảng không có ví, không có tài khoản trung gian, không giải ngân.
- **Không thu hộ phí.** Việc thanh toán phí subscription diễn ra ngoài hệ thống.
- **Không tính phần trăm trên lương.** Phí là cố định theo đầu người × Kỳ.

## Chu trình một tháng

1. Công ty chấm công và duyệt bảng công theo từng Kỳ.
2. Cuối mỗi Kỳ, công ty chuyển lương cho nhân viên qua ngân hàng.
3. Công ty tải lên kết quả chuyển khoản của Kỳ đó.
4. Hệ thống đối chiếu file với bảng công đã duyệt, đánh dấu nhân viên đã trả.
5. Hệ thống đếm số nhân viên distinct được trả trong Kỳ.
6. Lặp lại cho 4 Kỳ trong tháng.
7. Đầu tháng sau, hệ thống sinh báo cáo phí: tổng lượt nhân viên × Kỳ × đơn giá.
8. Nhà cung cấp gửi báo cáo cho công ty; công ty thanh toán phí ngoài hệ thống.

## Đơn vị tính phí

Đơn vị tính phí là **một nhân viên × một Kỳ**. Một nhân viên làm việc trong cả 4 Kỳ của tháng được tính 4 lượt.
