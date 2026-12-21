import { View, Text, StyleSheet } from 'react-native';
import Led from './Led';
import { colors } from '../theme';
import { typeLabel } from '../utils/format';

function SignalBars({ level, color }) {
  const heights = [10, 17, 24, 32];
  return (
    <View style={styles.bars}>
      {heights.map((h, i) => (
        <View
          key={i}
          style={{
            width: 9,
            height: h,
            borderRadius: 3,
            backgroundColor: i < level ? color : colors.line,
          }}
        />
      ))}
    </View>
  );
}

function levelOf(connected, type) {
  if (!connected) return 0;
  if (type === 'wifi' || type === 'ethernet') return 4;
  if (type === 'cellular') return 3;
  return 2;
}

export default function NetworkPanel({ net }) {
  const checking = net.isConnected === null;
  const connected = net.isConnected === true;

  const color = checking ? colors.amber : connected ? colors.online : colors.offline;
  const bg = checking ? colors.panel : connected ? colors.onlineBg : colors.offlineBg;
  const title = checking
    ? 'ĐANG KIỂM TRA...'
    : connected
    ? 'ĐÃ KẾT NỐI MẠNG'
    : 'MẤT KẾT NỐI MẠNG';

  const reach =
    net.isInternetReachable === null || net.isInternetReachable === undefined
      ? 'Chưa xác định'
      : net.isInternetReachable
      ? 'Truy cập được'
      : 'Không truy cập được';

  return (
    <View style={[styles.card, { backgroundColor: bg, borderColor: color }]}>
      <Text style={styles.kicker}>02 · KẾT NỐI MẠNG</Text>

      <View style={styles.row}>
        <Led color={color} />
        <View style={{ flex: 1, marginLeft: 6 }}>
          <Text style={[styles.title, { color }]}>{title}</Text>
          <Text style={styles.sub}>{typeLabel(net.type, net.details)}</Text>
        </View>
        <SignalBars level={levelOf(connected, net.type)} color={color} />
      </View>

      <View style={styles.meta}>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>LOẠI KẾT NỐI</Text>
          <Text style={styles.metaValue}>{net.type}</Text>
        </View>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>INTERNET</Text>
          <Text style={[styles.metaValue, { color }]}>{reach}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 18, padding: 18, borderWidth: 2 },
  kicker: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
    color: colors.muted,
    marginBottom: 12,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  title: { fontSize: 20, fontWeight: '800', letterSpacing: 1 },
  sub: { fontSize: 14, color: colors.text, marginTop: 2 },
  bars: { flexDirection: 'row', alignItems: 'flex-end', gap: 4 },
  meta: {
    flexDirection: 'row',
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  metaItem: { flex: 1 },
  metaLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    color: colors.muted,
  },
  metaValue: { fontSize: 15, fontWeight: '700', color: colors.text, marginTop: 3 },
});