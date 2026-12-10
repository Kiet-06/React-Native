# MyApp_V2 - Ứng dụng học từ vựng tiếng Anh

**Sinh viên:** Nguyễn Anh Kiệt

**Link Expo:** https://snack.expo.dev/@kiet06/myapp_v2

## Các component
| Component | Chức năng |
|---|---|
| `App` | Tiêu đề, thanh tab, chế độ sáng/tối |
| `Btn` | Nút bấm dùng chung, nhận `title`, `color`, `onPress` |
| `Endless` | Thẻ từ: học từ mới không lặp lại |
| `Quiz` | Trắc nghiệm 5 câu |
| `Spelling` | Luyện viết từ |
| `Dictionary` | Thêm, xóa, tìm từ |

## 1. Thẻ từ - giao diện sáng
Chọn đáp án đúng thì nút chuyển xanh, sai thì chuyển đỏ.
```jsx
const en = queue.current.pop(); // lấy ra khỏi danh sách nên không lặp
button(o, picked && o === q.vi ? '#15803d' : picked === o ? '#b91c1c' : '#4338ca', () => choose(o))
```
![Thẻ từ sáng](images/1.thetu-sang.jpg)

## 2. Thẻ từ - chế độ tối
Bấm biểu tượng 🌙 thì nền app chuyển sang tối.
```jsx
<Pressable onPress={() => setDark(!dark)}>
<View style={{ flex: 1, backgroundColor: dark ? '#111827' : '#eef2ff' }}>
```
![Thẻ từ tối](images/2.thetu-toi.jpg)

## 3. Trắc nghiệm
Làm 5 câu, đổi được chiều Anh - Việt, cuối bài hiện kết quả.
```jsx
if (o === q.answer) setScore(score + 1);
```
![Trắc nghiệm](images/3.tracnghiem.jpg)

## 4. Luyện viết
Gõ từ tiếng Anh theo nghĩa tiếng Việt, có gợi ý và phát âm.
```jsx
setMessage(text.trim().toLowerCase() === word.en ? '✅ Chính xác!' : '❌ Chưa đúng, thử lại');
```
![Luyện viết](images/4.luyenviet.jpg)

## 5. Từ điển
Thêm từ mới, xóa và tìm kiếm.
```jsx
setWords([...words, { en: newEn, vi: vi.trim(), topic: 'Của tôi' }]);
```
![Từ điển](images/5.tudien.jpg)
