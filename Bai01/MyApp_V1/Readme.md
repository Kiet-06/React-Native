
# MyApp_V1 – Ứng dụng Portfolio cá nhân

**Sinh viên:** Nguyễn Anh Kiệt  
**Chủ đề:** Thiết kế ứng dụng cá nhân bằng React Native  
**Công nghệ:** React Native, Expo, JavaScript
**Linh expo:** https://snack.expo.dev/@kiet06/-myapp_v1

## 1. Giới thiệu ý tưởng

MyApp_V1 là ứng dụng Portfolio cá nhân dành cho sinh viên Công nghệ thông tin. Ứng dụng giúp giới thiệu thông tin bản thân, trình bày các kỹ năng đang học, giới thiệu những dự án thực hành và cung cấp thông tin liên hệ.

Giao diện sử dụng tông màu xanh navy và trắng, thiết kế đơn giản, hiện đại, dễ sử dụng trên thiết bị di động.

## 2. Các chức năng chính

- **Trang chủ:** Hiển thị thông tin cá nhân, phần giới thiệu, mục tiêu học tập và lĩnh vực quan tâm.
- **Kỹ năng:** Hiển thị các kỹ năng công nghệ cùng mức độ thành thạo bằng thanh tiến trình.
- **Dự án:** Giới thiệu các dự án thực hành và công nghệ được sử dụng.
- **Liên hệ:** Hiển thị thông tin liên hệ và hỗ trợ mở liên kết email, GitHub, Facebook.
- **Điều hướng:** Cho phép chuyển đổi giữa bốn màn hình bằng thanh điều hướng phía dưới.

## 3. Cấu trúc thư mục

```text
MyApp_V1/
├── assets/
│   └── avatar.png
├── components/
│   ├── Header.js
│   ├── ProfileCard.js
│   ├── SkillCard.js
│   ├── ProjectCard.js
│   └── BottomNavigation.js
├── screens/
│   ├── HomeScreen.js
│   ├── SkillsScreen.js
│   ├── ProjectsScreen.js
│   └── ContactScreen.js
├── constants/
│   └── theme.js
├── App.js
├── package.json
└── README.md
```

## 4. Các Component và nhiệm vụ

| Component | Chức năng |
|---|---|
| `Header.js` | Hiển thị tiêu đề và dòng mô tả ở đầu màn hình. |
| `ProfileCard.js` | Hiển thị hồ sơ và phần giới thiệu cá nhân. |
| `SkillCard.js` | Hiển thị tên kỹ năng, biểu tượng và mức độ thành thạo. |
| `ProjectCard.js` | Hiển thị tên dự án, mô tả và các công nghệ sử dụng. |
| `BottomNavigation.js` | Tạo thanh điều hướng để chuyển giữa các màn hình. |

## 5. Các màn hình của ứng dụng

Ảnh minh họa được lưu trong thư mục `assets/screenshots/`.

### 5.1. Trang chủ

Hiển thị hồ sơ cá nhân, giới thiệu bản thân, mục tiêu và lĩnh vực quan tâm.

![Trang chủ](assets/screenshots/01-trang-chu.jpg)

### 5.2. Màn hình kỹ năng

Hiển thị danh sách kỹ năng công nghệ và thanh tiến trình thể hiện mức độ tự đánh giá.

![Kỹ năng](assets/screenshots/02-ky-nang.jpg)

### 5.3. Màn hình dự án

Hiển thị các dự án thực hành, nội dung mô tả và công nghệ sử dụng.

![Dự án](assets/screenshots/03-du-an.jpg)

### 5.4. Màn hình liên hệ

Hiển thị các kênh liên hệ và liên kết mạng xã hội.

![Liên hệ](assets/screenshots/04-lien-he.jpg)


## 6. Kết luận

MyApp_V1 là ứng dụng Portfolio cá nhân giúp tổng hợp và giới thiệu thông tin, kỹ năng cũng như các dự án học tập. Qua bài thực hành, em đã vận dụng kiến thức React Native để xây dựng các Component có thể tái sử dụng, tổ chức mã nguồn theo thư mục và tạo chức năng điều hướng giữa các màn hình.

---

**Lưu ý:** Các mức độ kỹ năng, dự án và thông tin liên hệ trong ứng dụng cần được chỉnh sửa theo thông tin thực tế trước khi nộp.

