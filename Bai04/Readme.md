
# StudentApp – Ứng dụng quản lý sinh viên

**Bài thực hành:** Bài 3 – Ứng dụng quản lý sinh viên (Student Manager)  
**Môn học:** Cơ sở dữ liệu và lưu trữ trên thiết bị di động  
**Sinh viên:** Nguyễn Anh Kiệt  
**Nền tảng:** React Native – Expo Snack
link expo: https://snack.expo.dev/@kiet06/studentapp?platform=web

---

## 1. Giới thiệu

StudentApp là ứng dụng quản lý sinh viên được xây dựng bằng React Native và Expo. Ứng dụng hỗ trợ quản lý thông tin sinh viên, lớp học, tìm kiếm hồ sơ và theo dõi kết quả học tập thông qua giao diện trực quan.

Ứng dụng được thiết kế để chạy trên Expo Snack Web và các nền tảng di động được hỗ trợ.

## 2. Chức năng chính

### 2.1. Tổng quan
- Hiển thị tổng số sinh viên và lớp học.
- Hiển thị điểm trung bình.
- Hiển thị thông tin tổng quan theo lớp.
- Truy cập nhanh đến các chức năng quản lý.

### 2.2. Quản lý sinh viên
- Xem danh sách sinh viên.
- Thêm hồ sơ sinh viên.
- Chỉnh sửa thông tin sinh viên.
- Xóa sinh viên và xác nhận trước khi xóa.
- Tìm kiếm theo mã sinh viên hoặc họ tên.
- Lọc sinh viên theo lớp.
- Sắp xếp theo họ tên hoặc điểm.

Thông tin sinh viên gồm:
- Mã sinh viên.
- Họ và tên.
- Lớp.
- Email.
- Số điện thoại.
- Điểm.

### 2.3. Quản lý lớp học
- Xem danh sách lớp.
- Thêm lớp học.
- Chỉnh sửa tên lớp.
- Xóa lớp học.
- Theo dõi số lượng sinh viên và điểm trung bình của từng lớp.

### 2.4. Thống kê
- Thống kê tổng số sinh viên.
- Thống kê tổng số lớp.
- Tính điểm trung bình.
- Hiển thị số lượng sinh viên và điểm trung bình theo từng lớp.

### 2.5. Lưu trữ dữ liệu
- Sử dụng SQLite thông qua thư viện expo-sqlite.
- Có dữ liệu mẫu ban đầu gồm 3 lớp và 20 sinh viên.
- Dữ liệu được lưu trữ trong cơ sở dữ liệu.

## 3. Công nghệ sử dụng

| Công nghệ | Mục đích |
|---|---|
| React Native | Xây dựng giao diện ứng dụng |
| Expo / Expo Snack | Phát triển và chạy thử ứng dụng |
| JavaScript | Xử lý logic ứng dụng |
| expo-sqlite | Lưu trữ cơ sở dữ liệu SQLite |
| @expo/vector-icons | Hiển thị biểu tượng |

## 4. Cấu trúc thư mục

```text
StudentApp/
├── assets/
│   └── screenshots/
│       ├── 01-tong-quan.png
│       ├── 02-thanh-dieu-huong.png
│       ├── 03-quan-ly-sinh-vien.png
│       ├── 04-quan-ly-lop-hoc.png
│       ├── 05-thong-ke-bao-cao.png
│       ├── 06-bieu-mau-them-du-lieu.png
│       ├── 07-bieu-mau-sua-du-lieu.png
│       └── 08-xac-nhan-xoa.png
├── components/
│   ├── AssetExample.js
│   ├── ClassCard.js
│   ├── ClassModal.js
│   ├── ConfirmDialog.js
│   ├── SearchBar.js
│   ├── Sidebar.js
│   ├── StatCard.js
│   ├── StudentModal.js
│   ├── StudentTable.js
│   └── TopHeader.js
├── constants/
│   └── theme.js
├── database/
│   ├── ClassRepository.js
│   ├── Database.js
│   ├── SeedData.js
│   └── StudentRepository.js
├── screens/
│   ├── AnalyticsScreen.js
│   ├── ClassesScreen.js
│   ├── DashboardScreen.js
│   ├── StudentDetailScreen.js
│   └── StudentsScreen.js
├── App.js
├── package.json
└── README.md
```

## 5. Hình ảnh giao diện

### Ảnh 1 – Màn hình tổng quan

![Màn hình tổng quan](images/01.tongquan.jpg)

### Ảnh 2 – Thanh điều hướng

![Thanh điều hướng](images/02.thanhdieuhuong.jpg)

### Ảnh 3 – Quản lý sinh viên

![Quản lý sinh viên](images/03.quanlysinhvien.jpg)

### Ảnh 4 – Quản lý lớp học

![Quản lý lớp học](images/04.quanlylophoc.jpg)

### Ảnh 5 – Thống kê và báo cáo

![Thống kê và báo cáo](images/05.thongkebaocao.jpg)

### Ảnh 6 – Biểu mẫu thêm dữ liệu

![Biểu mẫu thêm dữ liệu](assets/screenshots/06-bieu-mau-them-du-lieu.png)

### Ảnh 7 – Biểu mẫu sửa dữ liệu

![Biểu mẫu sửa dữ liệu](images/07.bieumausuadulieu.jpg)

### Ảnh 8 – Xác nhận xóa

![Xác nhận xóa](images/08.xacnhanxoa.jpg)

## 6. Cơ sở dữ liệu

Ứng dụng thiết kế hai bảng có quan hệ một – nhiều.

### Bảng `classes`

| Trường | Kiểu dữ liệu | Mô tả |
|---|---|---|
| `id` | INTEGER | Khóa chính, tự tăng |
| `name` | TEXT | Tên lớp, không được trống và không trùng |

### Bảng `students`

| Trường | Kiểu dữ liệu | Mô tả |
|---|---|---|
| `id` | INTEGER | Khóa chính, tự tăng |
| `class_id` | INTEGER | Khóa ngoại tham chiếu `classes(id)` |
| `code` | TEXT | Mã sinh viên, duy nhất |
| `fullname` | TEXT | Họ và tên sinh viên |
| `email` | TEXT | Email |
| `phone` | TEXT | Số điện thoại |
| `score` | REAL | Điểm, từ 0 đến 10 |

**Quan hệ:** Một lớp có nhiều sinh viên; mỗi sinh viên thuộc một lớp.

Khóa ngoại `class_id` liên kết bảng `students` với bảng `classes`. Khi xóa lớp, các sinh viên thuộc lớp đó cũng được xóa theo thiết lập `ON DELETE CASCADE`.

## 7. Hướng dẫn chạy ứng dụng

1. Mở dự án trên Expo Snack.
2. Chờ Snack cài đặt thư viện và biên dịch mã nguồn.
3. Chọn nền tảng Web để chạy ứng dụng trên trình duyệt.
4. Có thể chọn Android hoặc iOS để kiểm tra trên thiết bị tương ứng nếu môi trường hỗ trợ.

## 8. Dữ liệu mẫu

Khi chạy lần đầu, ứng dụng khởi tạo 3 lớp học:

- Công nghệ thông tin K18.
- Thiết kế đồ họa K18.
- Quản trị mạng K18.

Tổng cộng có 20 hồ sơ sinh viên mẫu.

Dữ liệu mẫu chỉ được thêm khi cơ sở dữ liệu chưa có lớp học.

## 9. Kiểm tra và ràng buộc dữ liệu

- Tên lớp không được để trống.
- Mã sinh viên không được để trống và không được trùng.
- Họ tên sinh viên không được để trống.
- Sinh viên phải được gán vào một lớp hợp lệ.
- Điểm phải nằm trong khoảng từ 0 đến 10.
- Email phải đúng định dạng nếu người dùng nhập email.
- Các câu lệnh SQLite sử dụng tham số để truyền dữ liệu đầu vào.

## 10. Thông tin dự án

- **Tên ứng dụng:** StudentApp
- **Phiên bản:** 1.0.0
- **Người thực hiện:** Nguyễn Anh Kiệt
- **Mục đích:** Bài tập thực hành xây dựng ứng dụng quản lý sinh viên.
- **Liên kết Expo Snack:** [Dán liên kết Snack của dự án tại đây]

---

*README được viết để giới thiệu cấu trúc, chức năng, cơ sở dữ liệu và hình ảnh minh họa của ứng dụng StudentApp.*

