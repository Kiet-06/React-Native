import { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors } from '../theme';

function RoastBar({ level }) {
  return (
    <View>
      <View style={styles.roastHead}>
        <Text style={styles.roastLabel}>ĐỘ RANG</Text>
        <Text style={styles.roastValue}>{level}/5</Text>
      </View>
      <View style={styles.bars}>
        {[1, 2, 3, 4, 5].map((n) => (
          <View key={n} style={[styles.bar, n <= level && styles.barOn]} />
        ))}
      </View>
    </View>
  );
}

export default function ProductCard({ item, index, width }) {
  const [picked, setPicked] = useState(false);

  return (
    <View style={[styles.card, { width }]}>
      <View style={[styles.cover, { backgroundColor: item.tint }]}>
        <View style={styles.circleBig} />
        <View style={styles.circleSmall} />
        <Text style={styles.emoji}>{item.emoji}</Text>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>{item.tag}</Text>
        </View>
        <Text style={styles.number}>{String(index + 1).padStart(2, '0')}</Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.origin}>{item.origin.toUpperCase()}</Text>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.note}>{item.note}</Text>

        <View style={styles.roastWrap}>
          <RoastBar level={item.roast} />
        </View>

        <View style={styles.footer}>
          <Text style={styles.price}>{item.price}</Text>
          <Pressable
            onPress={() => setPicked(!picked)}
            style={[styles.btn, picked && styles.btnOn]}
          >
            <Text style={[styles.btnText, picked && styles.btnTextOn]}>
              {picked ? '✓ Đã chọn' : 'Chọn mua'}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.line,
    overflow: 'hidden',
  },
  cover: {
    height: 140,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  circleBig: {
    position: 'absolute',
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: 'rgba(255,255,255,0.35)',
    right: -30,
    top: -40,
  },
  circleSmall: {
    position: 'absolute',
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: 'rgba(255,255,255,0.25)',
    left: -15,
    bottom: -20,
  },
  emoji: { fontSize: 58 },
  badge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: colors.ink,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
  },
  number: {
    position: 'absolute',
    right: 14,
    bottom: 8,
    fontSize: 26,
    fontWeight: '800',
    color: 'rgba(31,26,23,0.25)',
  },
  body: { padding: 16 },
  origin: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    color: colors.accent,
  },
  name: { fontSize: 19, fontWeight: '800', color: colors.ink, marginTop: 3 },
  note: { fontSize: 13, color: colors.muted, marginTop: 4, lineHeight: 18 },
  roastWrap: { marginTop: 14 },
  roastHead: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  roastLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: colors.muted,
  },
  roastValue: { fontSize: 11, fontWeight: '700', color: colors.ink },
  bars: { flexDirection: 'row', gap: 4 },
  bar: { flex: 1, height: 6, borderRadius: 3, backgroundColor: colors.line },
  barOn: { backgroundColor: colors.accent },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  price: { fontSize: 19, fontWeight: '800', color: colors.ink },
  btn: {
    backgroundColor: colors.ink,
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 20,
  },
  btnOn: { backgroundColor: colors.green },
  btnText: { color: '#FFFFFF', fontSize: 13, fontWeight: '700' },
  btnTextOn: { color: '#FFFFFF' },
});