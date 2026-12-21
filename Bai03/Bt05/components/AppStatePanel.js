import { View, Text, StyleSheet } from 'react-native';
import Led from './Led';
import { colors } from '../theme';

const MAP = {
  active: {
    color: colors.blue,
    title: 'ĐANG HOẠT ĐỘNG',
    sub: 'Foreground · active',
  },
  inactive: {
    color: colors.amber,
    title: 'TẠM NGƯNG',
    sub: 'Inactive · đang chuyển trạng thái',
  },
  background: {
    color: colors.violet,
    title: 'CHẠY NỀN',
    sub: 'Background',
  },
};

export default function AppStatePanel({ appState }) {
  const info = MAP[appState] || {
    color: colors.muted,
    title: String(appState).toUpperCase(),
    sub: 'Trạng thái khác',
  };

  return (
    <View style={styles.card}>
      <Text style={styles.kicker}>01 · TRẠNG THÁI ỨNG DỤNG</Text>
      <View style={styles.row}>
        <Led color={info.color} />
        <View style={{ flex: 1, marginLeft: 6 }}>
          <Text style={[styles.title, { color: info.color }]}>{info.title}</Text>
          <Text style={styles.sub}>{info.sub}</Text>
        </View>
        <View style={[styles.code, { borderColor: info.color }]}>
          <Text style={[styles.codeText, { color: info.color }]}>{appState}</Text>
        </View>
      </View>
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
  kicker: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
    color: colors.muted,
    marginBottom: 12,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  title: { fontSize: 22, fontWeight: '800', letterSpacing: 1 },
  sub: { fontSize: 13, color: colors.muted, marginTop: 2 },
  code: {
    borderWidth: 1.5,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  codeText: { fontSize: 12, fontWeight: '700' },
});