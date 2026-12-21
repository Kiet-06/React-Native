import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Monitor from './components/Monitor';
import { colors } from './theme';
import { formatTime } from './utils/format';

export default function App() {
  // Tắt giám sát = unmount <Monitor /> => listener bị hủy
  const [monitoring, setMonitoring] = useState(true);
  // Thời điểm hai listener được hủy (do Monitor báo về khi cleanup chạy)
  const [cleanedAt, setCleanedAt] = useState(null);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="light-content" />
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.container}>
            <Text style={styles.kicker}>DEVICE STATE APP</Text>
            <Text style={styles.title}>Trạm giám sát thiết bị</Text>

            <View style={styles.bar}>
              <View style={styles.chip}>
                <View
                  style={[
                    styles.chipDot,
                    { backgroundColor: monitoring ? colors.online : colors.muted },
                  ]}
                />
                <Text style={styles.chipText}>
                  {monitoring ? '2 listener đang hoạt động' : '0 listener (đã hủy)'}
                </Text>
              </View>

              <Pressable
                onPress={() => setMonitoring(!monitoring)}
                style={[styles.btn, !monitoring && styles.btnOn]}
              >
                <Text style={[styles.btnText, !monitoring && { color: colors.bg }]}>
                  {monitoring ? 'Tắt giám sát' : 'Bật giám sát'}
                </Text>
              </Pressable>
            </View>

            {monitoring ? (
              <Monitor onCleanup={setCleanedAt} />
            ) : (
              <View style={styles.off}>
                <Text style={styles.offTitle}>Giám sát đã tắt</Text>
                <Text style={styles.offText}>
                  Component Monitor đã bị unmount. Listener AppState và NetInfo đã được hủy,
                  không còn cập nhật thông tin.
                </Text>

                <View style={styles.proof}>
                  <Text style={styles.proofLabel}>NHẬT KÝ HỦY LISTENER</Text>
                  <Text style={styles.proofLine}>✓ AppState listener: appSub.remove()</Text>
                  <Text style={styles.proofLine}>✓ NetInfo listener: unsubscribeNet()</Text>
                  {cleanedAt ? (
                    <Text style={styles.proofTime}>
                      Đã hủy 2 listener lúc {formatTime(cleanedAt)}
                    </Text>
                  ) : null}
                </View>
              </View>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: 18, alignItems: 'center' },
  container: { width: '100%', maxWidth: 520 },
  kicker: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 4,
    color: colors.blue,
    marginTop: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
    marginTop: 4,
    marginBottom: 14,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    gap: 10,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.panel,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 8,
    flexShrink: 1,
  },
  chipDot: { width: 8, height: 8, borderRadius: 4, marginRight: 8 },
  chipText: { color: colors.text, fontSize: 12, fontWeight: '600' },
  btn: {
    borderWidth: 1.5,
    borderColor: colors.offline,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  btnOn: { backgroundColor: colors.online, borderColor: colors.online },
  btnText: { color: colors.offline, fontSize: 13, fontWeight: '800' },
  off: {
    backgroundColor: colors.panel,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: colors.line,
    borderStyle: 'dashed',
    padding: 24,
  },
  offTitle: { color: colors.text, fontSize: 18, fontWeight: '800' },
  offText: { color: colors.muted, fontSize: 14, marginTop: 8, lineHeight: 21 },
  proof: {
    marginTop: 18,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  proofLabel: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    color: colors.muted,
    marginBottom: 8,
  },
  proofLine: { color: colors.online, fontSize: 13, fontWeight: '600', marginTop: 3 },
  proofTime: { color: colors.text, fontSize: 13, fontWeight: '700', marginTop: 10 },
});