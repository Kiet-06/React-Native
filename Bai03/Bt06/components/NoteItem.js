import { useMemo, useRef } from 'react';
import { Animated, PanResponder, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, catOf } from '../theme';
import { formatDate } from '../utils/helpers';

const THRESHOLD = 90;

export default function NoteItem({ note, onPress, onDelete, onToggleImportant, onCopy }) {
  const x = useRef(new Animated.Value(0)).current;
  const cat = catOf(note.category);

  // Luôn giữ callback và dữ liệu mới nhất cho PanResponder
  const latest = useRef({});
  latest.current = { note, onDelete, onToggleImportant };

  const springBack = () =>
    Animated.spring(x, { toValue: 0, friction: 7, useNativeDriver: false }).start();

  const pan = useMemo(
    () =>
      PanResponder.create({
        // Chỉ nhận cử chỉ vuốt ngang để không chặn việc cuộn dọc
        onMoveShouldSetPanResponder: (_, g) =>
          Math.abs(g.dx) > 12 && Math.abs(g.dx) > Math.abs(g.dy) * 1.5,
        onPanResponderTerminationRequest: () => false,
        onPanResponderMove: (_, g) => {
          x.setValue(Math.max(-140, Math.min(140, g.dx)));
        },
        onPanResponderRelease: (_, g) => {
          if (g.dx <= -THRESHOLD) {
            latest.current.onDelete(latest.current.note); // vuốt trái: xóa (có xác nhận)
          } else if (g.dx >= THRESHOLD) {
            latest.current.onToggleImportant(latest.current.note); // vuốt phải: quan trọng
          }
          springBack();
        },
        onPanResponderTerminate: springBack,
      }),
    []
  );

  const starOpacity = x.interpolate({
    inputRange: [0, THRESHOLD],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });
  const delOpacity = x.interpolate({
    inputRange: [-THRESHOLD, 0],
    outputRange: [1, 0],
    extrapolate: 'clamp',
  });

  return (
    <View style={styles.wrap}>
      {/* Nền hiện ra khi vuốt */}
      <Animated.View style={[styles.bg, styles.bgStar, { opacity: starOpacity }]}>
        <Text style={styles.bgText}>
          {note.important ? '☆  Bỏ quan trọng' : '★  Quan trọng'}
        </Text>
      </Animated.View>
      <Animated.View style={[styles.bg, styles.bgDel, { opacity: delOpacity }]}>
        <Text style={styles.bgText}>Xóa  🗑</Text>
      </Animated.View>

      <Animated.View
        style={[
          styles.card,
          note.important && styles.cardStar,
          { transform: [{ translateX: x }] },
        ]}
        {...pan.panHandlers}
      >
        <View style={[styles.spine, { backgroundColor: cat.color }]} />
        <View style={styles.tape} />

        <Pressable style={styles.body} onPress={() => onPress(note)}>
          <View style={styles.titleRow}>
            <Text style={styles.title} numberOfLines={1}>
              {note.title || 'Không có tiêu đề'}
            </Text>
            {note.important ? <Text style={styles.star}>★</Text> : null}
          </View>

          {note.content ? (
            <Text style={styles.content} numberOfLines={3}>
              {note.content}
            </Text>
          ) : null}

          <View style={styles.footer}>
            <View style={[styles.tag, { backgroundColor: cat.color }]}>
              <Text style={styles.tagText}>{cat.label}</Text>
            </View>
            <Text style={styles.date}>{formatDate(note.updatedAt)}</Text>
            <Pressable onPress={() => onCopy(note)} hitSlop={8} style={styles.copy}>
              <Text style={styles.copyText}>Sao chép</Text>
            </Pressable>
          </View>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 14 },
  bg: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: 16,
    justifyContent: 'center',
  },
  bgStar: { backgroundColor: colors.gold, alignItems: 'flex-start', paddingLeft: 20 },
  bgDel: { backgroundColor: colors.danger, alignItems: 'flex-end', paddingRight: 20 },
  bgText: { color: colors.white, fontWeight: '800', fontSize: 15 },
  card: {
    flexDirection: 'row',
    backgroundColor: colors.paper,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: colors.line,
  },
  cardStar: { borderColor: colors.gold, borderWidth: 2 },
  spine: {
    width: 10,
    borderTopLeftRadius: 14,
    borderBottomLeftRadius: 14,
  },
  tape: {
    position: 'absolute',
    top: -7,
    left: 36,
    width: 54,
    height: 15,
    backgroundColor: 'rgba(242,176,30,0.55)',
    transform: [{ rotate: '-3deg' }],
  },
  body: { flex: 1, padding: 14, paddingTop: 16 },
  titleRow: { flexDirection: 'row', alignItems: 'center' },
  title: { flex: 1, fontSize: 18, fontWeight: '800', color: colors.ink },
  star: { fontSize: 20, color: colors.gold, marginLeft: 8 },
  content: { fontSize: 14, color: '#5A5648', marginTop: 6, lineHeight: 20 },
  footer: { flexDirection: 'row', alignItems: 'center', marginTop: 12, gap: 10 },
  tag: { borderRadius: 10, paddingHorizontal: 9, paddingVertical: 3 },
  tagText: { color: colors.white, fontSize: 11, fontWeight: '700' },
  date: { flex: 1, fontSize: 12, color: colors.muted },
  copy: {
    borderWidth: 1.5,
    borderColor: colors.line,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  copyText: { fontSize: 12, fontWeight: '700', color: colors.muted },
});