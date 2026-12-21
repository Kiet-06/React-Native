import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@profile_app_v1';

// Đọc hồ sơ đã lưu (trả về null nếu chưa có)
export async function loadProfile() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

// Lưu hoặc cập nhật hồ sơ
export async function saveProfile(profile) {
  await AsyncStorage.setItem(KEY, JSON.stringify(profile));
}

// Xóa hồ sơ
export async function removeProfile() {
  await AsyncStorage.removeItem(KEY);
}