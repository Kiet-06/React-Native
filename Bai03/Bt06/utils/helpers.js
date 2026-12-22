import { Alert, Platform } from 'react-native';

export const uid = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// Bỏ dấu tiếng Việt để tìm kiếm không phân biệt dấu
export function normalize(s = '') {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

const pad = (n) => String(n).padStart(2, '0');

export function formatDate(iso) {
  const d = new Date(iso);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)} · ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function formatTime(d) {
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

// Hộp thoại xác nhận trước khi xóa.
// Điện thoại: Alert.alert. Web (Snack preview): window.confirm vì Alert không hiện trên Web.
export function confirmDelete(title, message) {
  return new Promise((resolve) => {
    if (Platform.OS === 'web') {
      resolve(window.confirm(`${title}\n${message}`));
      return;
    }
    Alert.alert(
      title,
      message,
      [
        { text: 'Hủy', style: 'cancel', onPress: () => resolve(false) },
        { text: 'Xóa', style: 'destructive', onPress: () => resolve(true) },
      ],
      { cancelable: true, onDismiss: () => resolve(false) }
    );
  });
}