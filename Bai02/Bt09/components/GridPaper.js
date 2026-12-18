import React from 'react';
import { View, Dimensions, StyleSheet } from 'react-native';

const GRID = 28;
const GRID_COLOR = '#D3E3F5';
const MARGIN_COLOR = '#F4A3A0';
const { width, height } = Dimensions.get('window');

export default function GridPaper() {
  const cols = Math.ceil(width / GRID);
  const rows = Math.ceil(height / GRID);
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      {Array.from({ length: rows }, (_, i) => (
        <View key={'h' + i} style={{ position: 'absolute', left: 0, right: 0, top: i * GRID, height: 1, backgroundColor: GRID_COLOR }} />
      ))}
      {Array.from({ length: cols }, (_, i) => (
        <View key={'v' + i} style={{ position: 'absolute', top: 0, bottom: 0, left: i * GRID, width: 1, backgroundColor: GRID_COLOR }} />
      ))}
      <View style={{ position: 'absolute', top: 0, bottom: 0, left: GRID, width: 2, backgroundColor: MARGIN_COLOR }} />
    </View>
  );
}