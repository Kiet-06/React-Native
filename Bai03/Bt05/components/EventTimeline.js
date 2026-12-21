import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { formatTime, formatDate } from '../utils/format';

const KIND_COLOR = {
  start: colors.muted,
  background: colors.violet,
  foreground: colors.blue,
  online: colors.online,
  offline: colors.offline,
  network: colors.amber,
};

// Một dòng sự kiện trong lịch sử
function EventItem({ item, isLast }) {
  const color = KIND_COLOR[item.kind] || colors.muted;
  return (
    <View style={styles.item}>
      <View style={styles.rail}>
        <View style={[styles.node, { backgroundColor: color }]} />
        {!isLast ? <View style={styles.stem} /> : null}
      </View>
      <View style={styles.body}>
        <Text style={[styles.title, { color }]}>{item.title}</Text>
        <Text style={styles.detail}>{item.detail}</Text>
      </View>
      <View style={styles.timeBox}>
        <Text style={styles.time}>{formatTime(item.time)}</Text>
        <Text style={styles.date}>{formatDate(item.time)}</Text>
      </View>
    </View>
  );
}

export default function EventTimeline({ events }) {
  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <Text style={styles.kicker}>03 · NHẬT KÝ SỰ KIỆN</Text>
        <View style={styles.count}>
          <Text style={styles.countText}>{events.length}/5</Text>
        </View>
      </View>

      {events.length === 0 ? (
        <Text style={styles.empty}>Chưa có sự kiện nào</Text>
      ) : (
        events.map((e, i) => (
          <EventItem key={e.id} item={e} isLast={i === events.length - 1} />
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.panel,
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.line,
  },
  head: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  kicker: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
    color: colors.muted,
  },
  count: {
    backgroundColor: colors.panelSoft,
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  countText: { color: colors.text, fontSize: 12, fontWeight: '700' },
  empty: { color: colors.muted, fontSize: 14, paddingVertical: 10 },
  item: { flexDirection: 'row', minHeight: 56 },
  rail: { width: 22, alignItems: 'center' },
  node: { width: 12, height: 12, borderRadius: 6, marginTop: 4 },
  stem: { flex: 1, width: 2, backgroundColor: colors.line, marginVertical: 3 },
  body: { flex: 1, paddingBottom: 14, paddingRight: 8 },
  title: { fontSize: 15, fontWeight: '700' },
  detail: { fontSize: 13, color: colors.muted, marginTop: 2 },
  timeBox: { alignItems: 'flex-end' },
  time: { fontSize: 14, fontWeight: '700', color: colors.text },
  date: { fontSize: 11, color: colors.muted, marginTop: 2 },
});