import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { colors, CATEGORIES } from '../theme';

export default function FilterBar({ value, onChange, counts }) {
  const items = [
    { key: 'all', label: 'Tất cả', color: colors.ink },
    { key: 'star', label: '★ Quan trọng', color: colors.gold },
    ...CATEGORIES,
  ];

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      {items.map((it) => {
        const on = value === it.key;
        const textColor = on ? (it.key === 'star' ? colors.ink : colors.white) : it.color;
        return (
          <Pressable
            key={it.key}
            onPress={() => onChange(it.key)}
            style={[
              styles.chip,
              { borderColor: it.color },
              on && { backgroundColor: it.color },
            ]}
          >
            <Text style={[styles.text, { color: textColor }]}>
              {it.label} · {counts[it.key] || 0}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { gap: 8, paddingVertical: 4, paddingRight: 6 },
  chip: {
    borderWidth: 1.5,
    borderRadius: 20,
    paddingHorizontal: 13,
    paddingVertical: 7,
  },
  text: { fontSize: 13, fontWeight: '700' },
});