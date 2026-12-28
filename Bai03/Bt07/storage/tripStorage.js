import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = '@gps_trips_v1';

export async function loadTrips() {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export async function saveTrips(trips) {
  await AsyncStorage.setItem(KEY, JSON.stringify(trips));
}