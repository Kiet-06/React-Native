import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme';
import { accuracyInfo, formatClock, formatCoord, formatDateTime } from '../utils/geo';

const LEVEL_COLOR = {
  good: colors.go,
  ok: colors.amber,
  poor: colors.stop,
  none: colors.muted,
};

function Cell({ label, value, unit }) {
  return (
    <View style={styles.cell}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>
        {value}
        {unit ? <Text style={styles.unit}> {unit}</Text> : null}
      </Text>
    </View>
  );
}

export default function CoordinateCard({ current, watching, error, onRefresh }) {
  const acc = current ? accuracyInfo(current.accuracy) : accuracyInfo(null);
  const accColor = LEVEL_COLOR[acc.level];

  return (
    <View style={styles.card}>
      <View style={styles.head}>
        <Text style={styles.kicker}>VỊ TRÍ HIỆN TẠI</Text>
        <View style={styles.live}>
          <View
            style={[styles.liveDot, { backgroundColor: watching ? colors.go : colors.muted }]}
          />
          <Text style={styles.liveText}>{watching ? 'Đang theo dõi' : 'Tạm dừng'}</Text>
        </View>
      </View>

      {current ? (
        <>
          <View style={styles.row}>
            <Cell label="VĨ ĐỘ (LAT)" value={formatCoord(current.lat)} />
            <Cell label="KINH ĐỘ (LNG)" value={formatCoord(current.lng)} />
          </View>

          <View style={styles.row}>
            <View style={styles.cell}>
              <Text style={styles.label}>ĐỘ CHÍNH XÁC</Text>
              <Text style={[styles.value, { color: accColor }]}>
                {current.accuracy != null ? `± ${Math.round(current.accuracy)} m` : '--'}
              </Text>
              <Text style={[styles.quality, { color: accColor }]}>{acc.label}</Text>
            </View>
            <View style={styles.cell}>
              <Text style={styles.label}>THỜI GIAN GHI NHẬN</Text>
              <Text style={styles.value}>{formatClock(current.time)}</Text>
              <Text style={styles.quality}>{formatDateTime(current.time).slice(0, 10)}</Text>
            </View>
          </View>
        </>
      ) : (
        <Text style={styles.wait}>Đang xác định vị trí của bạn...</Text>
      )}

      {error ? <Text style={styles.error}>⚠ {error}</Text> : null}

      <Pressable style={styles.refresh} onPress={onRefresh}>
        <Text style={styles.refreshText}>↻ Làm mới vị trí</Text>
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
  live: { flexDirection: 'row', alignItems: 'center' },
  liveDot: { width: 8, height: 8, borderRadius: 4, marginRight: 6 },
  liveText: { fontSize: 12, fontWeight: '700', color: colors.ink },
  row: { flexDirection: 'row', marginTop: 16, gap: 12 },
  cell: { flex: 1 },
  label: { fontSize: 10, fontWeight: '700', letterSpacing: 1.5, color: colors.muted },
  value: { fontSize: 18, fontWeight: '800', color: colors.ink, marginTop: 4 },
  unit: { fontSize: 12, color: colors.muted },
  quality: { fontSize: 12, fontWeight: '700', color: colors.muted, marginTop: 2 },
  wait: { fontSize: 14, color: colors.muted, marginTop: 16 },
  error: { color: colors.stop, fontWeight: '700', fontSize: 13, marginTop: 12 },
  refresh: {
    alignSelf: 'flex-start',
    marginTop: 16,
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  refreshText: { fontSize: 13, fontWeight: '800', color: colors.forest },
});