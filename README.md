# Bài 39 – ClinicCare | Hệ thống quản lý đặt lịch khám bệnh & tra cứu

**Họ tên:** Huỳnh Thành Đức  
**MSSV:** 241A010770  
**Công nghệ:** HTML5, CSS3, JavaScript ES6+, DOM, LocalStorage  
**Ngày đề:** 02/12/2026

## 1. Cấu trúc thư mục

```text
Bai39_ClinicCare/
├── index.html             # Giao diện 1: bệnh nhân đặt lịch khám
├── admin.html             # Giao diện 2: quản trị tra cứu, cập nhật lịch hẹn
├── bt38.html              # Trang chủ bài tập, thông tin sinh viên và liên kết bài 37/38/T4-T8/K4-K8
├── css/
│   └── style.css          # CSS responsive dùng chung
├── js/
│   ├── common.js          # Đọc/ghi LocalStorage, định dạng ngày, sinh mã
│   ├── booking.js         # Validation và xử lý đặt lịch, modal thành công
│   └── admin.js           # Tìm kiếm, sắp xếp, đổi trạng thái, thống kê
├── images/
│   └── README.txt         # Ghi chú tài nguyên ảnh
└── screenshots/           # Ảnh xem trước bố cục; thay bằng ảnh chụp trình duyệt thật sau triển khai
```

## 2. Chạy thử trên máy

1. Giải nén thư mục.
2. Mở bằng VS Code (khuyến nghị dùng Live Server), chạy `run_local.bat` trên Windows hoặc chạy máy chủ tĩnh tại thư mục gốc bằng `python -m http.server 8000`.
3. Mở `http://localhost:8000/index.html` để đặt lịch.
4. Mở `http://localhost:8000/admin.html` để tra cứu và quản lý.
5. Mở `http://localhost:8000/bt38.html` để xem trang chủ liên kết bài tập.

Nên dùng máy chủ tĩnh (Live Server hoặc GitHub Pages) thay vì mở trực tiếp bằng `file://`, để các trang có cùng origin và chia sẻ LocalStorage ổn định.

## 3. Đối chiếu yêu cầu đề thi

### Giao diện 1 – Đặt lịch khám (4 điểm)

| Yêu cầu | Phần triển khai |
|---|---|
| Họ tên bệnh nhân | Trường `fullName`, bắt buộc nhập |
| Số điện thoại | Trường `phone`, kiểm tra regex `^0\\d{9}$` |
| Email | Trường `email`, `type=email`, bắt buộc và kiểm tra định dạng |
| Khoa khám | Nội, Ngoại, Nhi, Răng Hàm Mặt |
| Ngày khám | Input date, `min` tự cập nhật theo ngày hiện tại và kiểm tra lại khi submit |
| Khung giờ | 08:00–11:30 và 13:30–17:00, các lựa chọn cách nhau 30 phút |
| Triệu chứng | Textarea bắt buộc nhập |
| Sinh mã lịch | Dạng `CC-[4 chữ số ngẫu nhiên]-[DDMMYYYY]`; kiểm tra tránh trùng mã đã lưu |
| Lưu lịch hẹn | Lưu toàn bộ hồ sơ vào `localStorage` với khóa `cliniccare_appointments_v1` |
| Thông báo thành công | Modal tùy chỉnh, hiển thị mã vừa tạo; không dùng `alert()` |
| Responsive | CSS Grid/Flexbox và breakpoint cho màn hình nhỏ |

### Giao diện 2 – Tra cứu & quản lý (4 điểm)

| Yêu cầu | Phần triển khai |
|---|---|
| Bảng lịch hẹn | Có mã, họ tên, số điện thoại, khoa, ngày giờ và trạng thái |
| Tìm kiếm nâng cao | Lọc tức thời theo số điện thoại hoặc mã lịch hẹn |
| Đổi trạng thái | Chọn Chờ xác nhận / Đã xác nhận / Đã hủy ngay trên dòng; ghi lại LocalStorage |
| Sắp xếp | Ngày giờ khám tăng dần hoặc giảm dần |
| Thống kê | Tổng lịch, chờ xác nhận, đã xác nhận, đã hủy |

### Trang chủ bài tập 38 và liên kết bài cũ

`bt38.html` hiển thị họ tên, MSSV 241A010770, liên kết Bài 37, Bài 38, trang tổng hợp T4–T8/K4–K8 và từng bài T4, T5, T6, T7, T8, K4, K5, K6, K7, K8.

## 4. LocalStorage – lưu ý quan trọng

Đây là ứng dụng front-end tĩnh nên LocalStorage lưu dữ liệu theo **trình duyệt và origin**. Khi mở cùng website trên một thiết bị/trình duyệt khác, dữ liệu không tự đồng bộ. Dữ liệu trong LocalStorage cũng không được mã hóa như một hệ quản trị bệnh án thực tế; chỉ dùng dữ liệu giả để kiểm thử, không nhập thông tin bệnh nhân thật. Muốn nhiều người dùng cùng xem một cơ sở dữ liệu thực tế cần backend, xác thực và database phù hợp.

## 5. Triển khai GitHub Pages

1. Tạo repository GitHub, ví dụ `Bai39-ClinicCare`.
2. Upload toàn bộ nội dung bên trong thư mục này (không chỉ upload file ZIP).
3. Vào **Settings → Pages**.
4. Trong **Build and deployment**, chọn **Deploy from a branch**, branch `main`, folder `/ (root)`, rồi Save.
5. Sau khi GitHub Pages hoàn tất triển khai, kiểm tra URL được cung cấp. Nếu repository tên `Bai39-ClinicCare`, URL thường có dạng `https://<username>.github.io/Bai39-ClinicCare/`.
6. Kiểm tra lần lượt `/`, `/admin.html`, và `/bt38.html`; thử tạo lịch ở trang đầu rồi xác nhận lịch xuất hiện ở trang quản lý.
7. Ghi URL website đã triển khai vào phần trả lời theo yêu cầu đề thi.

**Lưu ý:** mã nguồn hiện được đóng gói sẵn, nhưng chưa được đẩy lên tài khoản GitHub hoặc triển khai hosting. Cần đăng nhập GitHub và thực hiện bước xuất bản trên tài khoản của bạn.

## 6. Tối ưu hình ảnh

Đề ClinicCare không yêu cầu ảnh sản phẩm. Bản triển khai này dùng CSS để tạo khối minh họa ở trang đặt lịch, không có ảnh bitmap cần nén. Vì vậy không có tệp ảnh sản phẩm trong `images/`; nếu bổ sung hình ảnh sau này, hãy nén trước khi đưa vào thư mục này.

## 7. Ảnh chụp màn hình

Các ảnh trong `screenshots/` hiện là bản xem trước bố cục được kết xuất từ HTML/CSS, không phải ảnh chụp tương tác sau khi triển khai. Hãy chạy ứng dụng trên trình duyệt, tạo một số lịch mẫu và thay các ảnh này bằng ảnh chụp thật trước khi nộp nếu giảng viên yêu cầu minh chứng runtime.

## 8. Trước khi nộp

- [x] Đã cập nhật MSSV 241A010770 trong `bt38.html` và thông tin dự án.
- [ ] Chạy thử đặt lịch với dữ liệu kiểm thử.
- [ ] Kiểm tra mã lịch có đúng cấu trúc `CC-1234-DDMMYYYY`.
- [ ] Kiểm tra tìm kiếm theo số điện thoại và mã lịch.
- [ ] Thử đổi trạng thái và tải lại trang để xác nhận dữ liệu vẫn được lưu.
- [ ] Thử cả sắp xếp tăng dần và giảm dần.
- [ ] Triển khai hosting, kiểm tra URL và đưa URL vào phần trả lời.
- [ ] Đính kèm file Word báo cáo và ảnh chụp kết quả.
- [ ] Đã đóng gói theo tên `241A010770_HuynhThanhDuc_bt39.zip`.
