import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@my_settings_v1';

// Cấu hình mặc định
export const DEFAULTS = {
  name: '',
  email: '',
  language: 'vi', // vi | en
  theme: 'light', // light | dark
  fontSize: 'medium', // small | medium | large | xlarge
  notifications: {
    push: true,
    sound: true,
    vibrate: false,
    email: false,
  },
};

// Đọc cấu hình đã lưu. found = true nếu trước đó đã có dữ liệu.
export async function loadSettings() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return { settings: DEFAULTS, found: false };
    const saved = JSON.parse(raw);
    return {
      found: true,
      settings: {
        ...DEFAULTS,
        ...saved,
        notifications: { ...DEFAULTS.notifications, ...(saved.notifications || {}) },
      },
    };
  } catch (e) {
    return { settings: DEFAULTS, found: false };
  }
}

// Lưu toàn bộ cấu hình
export async function saveSettings(settings) {
  await AsyncStorage.setItem(KEY, JSON.stringify(settings));
}