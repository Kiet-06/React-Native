import { Pressable, StyleSheet, Text, View } from 'react-native';
import RouteMap from './RouteMap';
import { colors } from '../theme';
import { avgSpeed, formatDistance, formatDuration, formatShort } from '../utils/geo';

function TripItem({ trip, onCopy, onDelete }) {
  const duration = trip.endedAt - trip.startedAt;
  return (
    <View style={styles.item}>
      <RouteMap points={trip.points} height={96} compact />

      <View style={styles.body}>
        <Text style={styles.name}>{trip.name}</Text>
        <Text style={styles.date}>{formatShort(trip.startedAt)}</Text>

        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{formatDistance(trip.distance)}</Text>
            <Text style={styles.statLabel}>QUÃNG ĐƯỜNG</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{formatDuration(duration)}</Text>
            <Text style={styles.statLabel}>THỜI GIAN</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{avgSpeed(trip.distance, duration).toFixed(1)}</Text>
            <Text style={styles.statLabel}>KM/H</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <Pressable style={styles.copy} onPress={() => onCopy(trip)}>
            <Text style={styles.copyText}>⧉ Sao chép để chia sẻ</Text>
          </Pressable>
          <Pressable style={styles.del} onPress={() => onDelete(trip)}>
            <Text style={styles.delText}>Xóa</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

export default function TripHistory({ trips, onCopy, onDelete }) {
  return (
    <View>
      <View style={styles.head}>
        <Text style={styles.kicker}>LỊCH SỬ HÀNH TRÌNH</Text>
        <View style={styles.count}>
          <Text style={styles.countText}>{trips.length}</Text>
        </View>
      </View>

      {trips.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🗺</Text>
          <Text style={styles.emptyText}>Chưa có hành trình nào được lưu</Text>
        </View>
      ) : (
        trips.map((t) => (
          <TripItem key={t.id} trip={t} onCopy={onCopy} onDelete={onDelete} />
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  kicker: { fontSize: 11, fontWeight: '800', letterSpacing: 2, color: colors.muted },
  count: {
    marginLeft: 10,
    backgroundColor: colors.forest,
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 2,
  },
  countText: { color: colors.white, fontSize: 12, fontWeight: '800' },
  empty: {
    alignItems: 'center',
    paddingVertical: 28,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.line,
    borderRadius: 18,
  },
  emptyIcon: { fontSize: 34 },
  emptyText: { color: colors.muted, fontSize: 14, marginTop: 6 },
  item: {
    backgroundColor: colors.card,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: colors.line,
    padding: 12,
    marginBottom: 14,
  },
  body: { paddingHorizontal: 4, paddingTop: 12 },
  name: { fontSize: 17, fontWeight: '800', color: colors.ink },
  date: { fontSize: 12, color: colors.muted, marginTop: 2 },
  stats: { flexDirection: 'row', marginTop: 12, gap: 8 },
  stat: { flex: 1 },
  statValue: { fontSize: 17, fontWeight: '800', color: colors.forest },
  statLabel: { fontSize: 9, fontWeight: '700', letterSpacing: 1.5, color: colors.muted, marginTop: 2 },
  actions: { flexDirection: 'row', gap: 10, marginTop: 14 },
  copy: {
    flex: 1,
    backgroundColor: colors.forest,
    borderRadius: 14,
    paddingVertical: 11,
    alignItems: 'center',
  },
  copyText: { color: colors.white, fontWeight: '800', fontSize: 14 },
  del: {
    borderWidth: 2,
    borderColor: colors.stop,
    borderRadius: 14,
    paddingHorizontal: 20,
    justifyContent: 'center',
  },
  delText: { color: colors.stop, fontWeight: '800', fontSize: 14 },
});