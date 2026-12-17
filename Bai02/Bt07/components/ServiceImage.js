import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Ảnh minh họa dịch vụ: nền màu + 2 hình tròn trang trí + biểu tượng ở giữa
// Props: emoji, bg (màu nền), circle (màu hình tròn), emojiSize, style
export default function ServiceImage({ emoji, bg, circle, emojiSize = 40, style }) {
  return (
    <View style={[styles.box, { backgroundColor: bg }, style]}>
      <View style={[styles.circleBig, { backgroundColor: circle }]} />
      <View style={[styles.circleSmall, { backgroundColor: circle }]} />
      <Text style={{ fontSize: emojiSize }}>{emoji}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  circleBig: {
    position: 'absolute',
    width: '70%',
    aspectRatio: 1,
    borderRadius: 999,
    top: '-25%',
    right: '-20%',
    opacity: 0.7,
  },
  circleSmall: {
    position: 'absolute',
    width: '45%',
    aspectRatio: 1,
    borderRadius: 999,
    bottom: '-15%',
    left: '-10%',
    opacity: 0.7,
  },
});