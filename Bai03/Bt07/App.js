import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import PermissionGate from './components/PermissionGate';
import CoordinateCard from './components/CoordinateCard';
import RouteMap from './components/RouteMap';
import TripControls from './components/TripControls';
import TripHistory from './components/TripHistory';
import { usePermission } from './hooks/usePermission';
import { useTracker } from './hooks/useTracker';
import { loadTrips, saveTrips } from './storage/tripStorage';
import { confirmAction, notify } from './utils/dialog';
import { buildShareText, formatDistance, formatShort } from './utils/geo';
import { colors } from './theme';

export default function App() {
  const perm = usePermission();
  const granted = perm.status === 'granted';
  const tracker = useTracker(granted);

  const [trips, setTrips] = useState([]);
  const [toast, setToast] = useState('');
  const timer = useRef(null);
  const notified = useRef(false);

  // Đọc lịch sử hành trình đã lưu khi mở ứng dụng
  useEffect(() => {
    loadTrips().then(setTrips);
    return () => clearTimeout(timer.current);
  }, []);

  // Xử lý khi người dùng từ chối quyền vị trí
  useEffect(() => {
    if (perm.status === 'denied' && !notified.current) {
      notified.current = true;
      notify(
        'Chưa có quyền vị trí',
        'Bạn đã từ chối quyền truy cập vị trí nên ứng dụng không thể ghi hành trình. Hãy cấp quyền để tiếp tục sử dụng.'
      );
    }
    if (perm.status === 'granted') notified.current = false;
  }, [perm.status]);

  const showToast = (text) => {
    setToast(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(''), 2000);
  };

  const handleStop = async () => {
    const ok = await confirmAction(
      'Kết thúc hành trình?',
      `Bạn đã đi ${formatDistance(tracker.distance)}. Hành trình sẽ được lưu vào lịch sử.`,
      'Kết thúc'
    );
    if (!ok) return;

    const trip = tracker.stop();
    if (trip.points.length < 2) {
      notify(
        'Chưa đủ dữ liệu',
        'Cần ít nhất 2 điểm vị trí để tính quãng đường nên hành trình này không được lưu.'
      );
      return;
    }
    trip.name = `Hành trình ${formatShort(trip.startedAt)}`;
    const next = [trip, ...trips].slice(0, 50);
    setTrips(next);
    await saveTrips(next);
    showToast('Đã lưu hành trình vào lịch sử');
  };

  const handleCopy = async (trip) => {
    try {
      await Clipboard.setStringAsync(buildShareText(trip));
      showToast('Đã sao chép thông tin hành trình');
    } catch (e) {
      showToast('Không sao chép được');
    }
  };

  const handleDelete = async (trip) => {
    const ok = await confirmAction(
      'Xóa hành trình?',
      `"${trip.name}" sẽ bị xóa khỏi lịch sử.`,
      'Xóa'
    );
    if (!ok) return;
    const next = trips.filter((t) => t.id !== trip.id);
    setTrips(next);
    await saveTrips(next);
    showToast('Đã xóa hành trình');
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="light-content" />
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.container}>
            <View style={styles.header}>
              <Text style={styles.kicker}>GPS APP</Text>
              <Text style={styles.title}>Nhật ký hành trình</Text>
            </View>

            {perm.status === 'checking' ? (
              <ActivityIndicator size="large" color={colors.forest} style={{ marginTop: 40 }} />
            ) : !granted ? (
              <PermissionGate
                status={perm.status}
                canAskAgain={perm.canAskAgain}
                detail={perm.detail}
                onRequest={perm.request}
                onRecheck={perm.check}
              />
            ) : (
              <View style={{ gap: 14 }}>
                <CoordinateCard
                  current={tracker.current}
                  watching={tracker.watching}
                  error={tracker.error}
                  onRefresh={tracker.refresh}
                />
                <RouteMap points={tracker.points} />
                <TripControls tracker={tracker} onStart={tracker.start} onStop={handleStop} />
                <TripHistory trips={trips} onCopy={handleCopy} onDelete={handleDelete} />
              </View>
            )}
          </View>
        </ScrollView>

        {toast ? (
          <View style={styles.toast} pointerEvents="none">
            <Text style={styles.toastText}>{toast}</Text>
          </View>
        ) : null}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.paper },
  scroll: { padding: 18, paddingBottom: 60, alignItems: 'center' },
  container: { width: '100%', maxWidth: 560 },
  header: {
    backgroundColor: colors.forest,
    borderRadius: 22,
    padding: 20,
    marginBottom: 14,
  },
  kicker: { fontSize: 11, fontWeight: '800', letterSpacing: 4, color: '#8FC9A8' },
  title: { fontSize: 28, fontWeight: '800', color: colors.white, marginTop: 4 },
  toast: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    backgroundColor: colors.forest,
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  toastText: { color: colors.white, fontWeight: '700', fontSize: 14 },
});