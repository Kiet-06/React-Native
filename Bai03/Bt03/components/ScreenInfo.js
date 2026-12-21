import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

// Biểu tượng điện thoại: dọc thì đứng, ngang thì nằm
function PhoneIcon({ isLandscape }) {
  return (
    <View style={styles.iconBox}>
      <View
        style={[
          styles.phone,
          isLandscape ? { width: 40, height: 24 } : { width: 24, height: 40 },
        ]}
      >
        <View style={styles.phoneDot} />
      </View>
    </View>
  );
}

function Stat({ label, value, unit }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statLabel}>{label}</Text>
      <Text style={styles.statValue}>
        {value}
        {unit ? <Text style={styles.statUnit}> {unit}</Text> : null}
      </Text>
    </View>
  );
}

export default function ScreenInfo({ width, height, isLandscape, columns }) {
  const sizeText =
    columns === 1 ? 'Vùng hẹp' : columns === 2 ? 'Vùng vừa' : 'Vùng rộng';

  return (
    <View style={styles.box}>
      <View style={styles.top}>
        <PhoneIcon isLandscape={isLandscape} />
        <View style={styles.topText}>
          <Text style={styles.kicker}>VÙNG HIỂN THỊ</Text>
          <Text style={styles.mode}>
            {isLandscape ? 'Chế độ ngang' : 'Chế độ dọc'}
          </Text>
          <Text style={styles.sub}>
            {sizeText} · hiển thị {columns} cột
          </Text>
        </View>
      </View>

      <View style={styles.stats}>
        <Stat label="CHIỀU RỘNG" value={Math.round(width)} unit="px" />
        <View style={styles.divider} />
        <Stat label="CHIỀU CAO" value={Math.round(height)} unit="px" />
        <View style={styles.divider} />
        <Stat label="SỐ CỘT" value={columns} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    backgroundColor: colors.ink,
    borderRadius: 20,
    padding: 18,
    marginBottom: 6,
  },
  top: { flexDirection: 'row', alignItems: 'center' },
  iconBox: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: colors.inkSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  phone: {
    borderWidth: 2.5,
    borderColor: colors.gold,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  phoneDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.gold,
  },
  topText: { flex: 1 },
  kicker: {
    color: colors.gold,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
  },
  mode: { color: '#FFFFFF', fontSize: 24, fontWeight: '800', marginTop: 2 },
  sub: { color: '#B9ADA2', fontSize: 13, marginTop: 2 },
  stats: {
    flexDirection: 'row',
    marginTop: 16,
    backgroundColor: colors.inkSoft,
    borderRadius: 14,
    paddingVertical: 12,
  },
  stat: { flex: 1, alignItems: 'center' },
  statLabel: {
    color: '#9C9086',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
  },
  statValue: { color: '#FFFFFF', fontSize: 22, fontWeight: '800', marginTop: 4 },
  statUnit: { color: '#9C9086', fontSize: 12, fontWeight: '600' },
  divider: { width: 1, backgroundColor: '#463D36' },
});