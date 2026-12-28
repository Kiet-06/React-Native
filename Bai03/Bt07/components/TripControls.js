import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';
import { avgSpeed, formatClock, formatDistance, formatDuration } from '../utils/geo';

function Stat({ label, value }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function TripControls({ tracker, onStart, onStop }) {
  const tracking = tracker.status === 'tracking';
  const speed = avgSpeed(tracker.distance, tracker.elapsed);

  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <Text style={styles.kicker}>HÀNH TRÌNH</Text>
        <View style={[styles.chip, { backgroundColor: tracking ? colors.trailSoft : colors.topo }]}>
          <Text style={[styles.chipText, { color: tracking ? colors.trail : colors.muted }]}>
            {tracking ? '● ĐANG GHI' : '○ CHƯA BẮT ĐẦU'}
          </Text>
        </View>
      </View>

      <View style={styles.stats}>
        <Stat label="QUÃNG ĐƯỜNG" value={formatDistance(tracker.distance)} />
        <Stat label="THỜI GIAN" value={formatDuration(tracker.elapsed)} />
      </View>
      <View style={styles.stats}>
        <Stat label="SỐ ĐIỂM" value={String(tracker.points.length)} />
        <Stat label="TỐC ĐỘ TB" value={`${speed.toFixed(1)} km/h`} />
      </View>

      {tracker.bgNote ? (
        <View style={styles.bg}>
          <Text style={styles.bgText}>
            ⏸ Xuống nền lúc {formatClock(tracker.bgNote.leftAt)}
            {tracker.bgNote.backAt
              ? ` · quay lại lúc ${formatClock(tracker.bgNote.backAt)}`
              : ' · đang chờ quay lại'}
          </Text>
          <Text style={styles.bgSub}>Ứng dụng tự tiếp tục theo dõi khi quay lại.</Text>
        </View>
      ) : null}

      <Pressable
        style={[styles.btn, { backgroundColor: tracking ? colors.stop : colors.go }]}
        onPress={tracking ? onStop : onStart}
      >
        <Text style={styles.btnText}>
          {tracking ? '■  Kết thúc hành trình' : '▶  Bắt đầu hành trình'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: colors.line,
    padding: 18,
  },
  head: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  kicker: { fontSize: 11, fontWeight: '800', letterSpacing: 2, color: colors.muted },
  chip: { borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4 },
  chipText: { fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  stats: { flexDirection: 'row', marginTop: 16, gap: 12 },
  stat: { flex: 1 },
  statValue: { fontSize: 24, fontWeight: '800', color: colors.forest },
  statLabel: { fontSize: 10, fontWeight: '700', letterSpacing: 1.5, color: colors.muted, marginTop: 2 },
  bg: {
    marginTop: 16,
    backgroundColor: '#FFF4D6',
    borderRadius: 12,
    padding: 12,
  },
  bgText: { fontSize: 13, fontWeight: '700', color: '#8A6410' },
  bgSub: { fontSize: 12, color: '#8A6410', marginTop: 2 },
  btn: { marginTop: 20, borderRadius: 16, paddingVertical: 15, alignItems: 'center' },
  btnText: { color: colors.white, fontWeight: '800', fontSize: 17 },
});