import { View, Text, StyleSheet } from 'react-native';
import { useDeviceState } from '../hooks/useDeviceState';
import AppStatePanel from './AppStatePanel';
import NetworkPanel from './NetworkPanel';
import EventTimeline from './EventTimeline';
import Led from './Led';
import { colors } from '../theme';
import { formatTime } from '../utils/format';

// Component giám sát: gắn listener khi mount, hủy listener khi unmount
export default function Monitor({ onCleanup }) {
  const { appState, net, events, lastUpdate, updateCount } =
    useDeviceState(onCleanup);

  return (
    <View style={{ gap: 14 }}>
      <AppStatePanel appState={appState} />
      <NetworkPanel net={net} />
      <EventTimeline events={events} />

      <View style={styles.live}>
        <Led color={colors.online} size={8} />
        <View style={{ marginLeft: 4 }}>
          <Text style={styles.liveTitle}>ĐANG LẮNG NGHE · TỰ ĐỘNG CẬP NHẬT</Text>
          <Text style={styles.liveSub}>
            Đã nhận {updateCount} lần cập nhật · lần cuối {formatTime(lastUpdate)}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  live: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  liveTitle: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.5,
    color: colors.online,
  },
  liveSub: { fontSize: 12, color: colors.muted, marginTop: 2 },
});