import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Ellipse, Line, Polyline, Rect } from 'react-native-svg';
import { colors } from '../theme';

// Chuyển (lat, lng) thành (x, y) trong khung w x h
function project(points, w, h, pad) {
  const lats = points.map((p) => p.lat);
  const lngs = points.map((p) => p.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);
  const kx = Math.cos((((minLat + maxLat) / 2) * Math.PI) / 180);

  // Khoảng tối thiểu ~20 m để nhiễu GPS nhỏ không bị phóng quá lớn
  const spanX = Math.max((maxLng - minLng) * kx, 0.0002);
  const spanY = Math.max(maxLat - minLat, 0.0002);
  const scale = Math.min((w - pad * 2) / spanX, (h - pad * 2) / spanY);
  const offX = (w - spanX * scale) / 2;
  const offY = (h - spanY * scale) / 2;

  return points.map((p) => ({
    x: offX + (p.lng - minLng) * kx * scale + ((spanX - (maxLng - minLng) * kx) * scale) / 2,
    y: offY + (maxLat - p.lat) * scale + ((spanY - (maxLat - minLat)) * scale) / 2,
  }));
}

export default function RouteMap({ points, height = 230, compact = false }) {
  const [w, setW] = useState(0);
  const pts = w > 0 && points.length > 0 ? project(points, w, height, compact ? 14 : 30) : [];
  const line = pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <View
      style={[styles.box, { height }]}
      onLayout={(e) => setW(e.nativeEvent.layout.width)}
    >
      {w > 0 ? (
        <Svg width={w} height={height}>
          <Rect width={w} height={height} fill={colors.topo} />

          {/* Đường đồng mức */}
          {[0.95, 0.75, 0.55, 0.35].map((k, i) => (
            <Ellipse
              key={i}
              cx={w * 0.62}
              cy={height * 0.55}
              rx={w * k * 0.55}
              ry={height * k * 0.5}
              stroke={colors.contour}
              strokeWidth={1.3}
              fill="none"
            />
          ))}

          {/* Lưới tọa độ */}
          {!compact
            ? [1, 2, 3].map((i) => (
                <Line
                  key={'v' + i}
                  x1={(w * i) / 4}
                  y1={0}
                  x2={(w * i) / 4}
                  y2={height}
                  stroke={colors.grid}
                  strokeWidth={1}
                  strokeDasharray="4 6"
                />
              ))
            : null}
          {!compact
            ? [1, 2].map((i) => (
                <Line
                  key={'h' + i}
                  x1={0}
                  y1={(height * i) / 3}
                  x2={w}
                  y2={(height * i) / 3}
                  stroke={colors.grid}
                  strokeWidth={1}
                  strokeDasharray="4 6"
                />
              ))
            : null}

          {/* Đường đi */}
          {pts.length > 1 ? (
            <Polyline
              points={line}
              fill="none"
              stroke={colors.trail}
              strokeWidth={compact ? 3 : 5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null}

          {/* Điểm đầu (xanh) và điểm cuối (cam) */}
          {pts.length > 0 ? (
            <Circle
              cx={pts[0].x}
              cy={pts[0].y}
              r={compact ? 5 : 8}
              fill={colors.go}
              stroke={colors.white}
              strokeWidth={2}
            />
          ) : null}
          {pts.length > 1 ? (
            <Circle
              cx={pts[pts.length - 1].x}
              cy={pts[pts.length - 1].y}
              r={compact ? 5 : 8}
              fill={colors.trail}
              stroke={colors.white}
              strokeWidth={2}
            />
          ) : null}
        </Svg>
      ) : null}

      {/* La bàn */}
      {!compact ? (
        <View style={styles.compass}>
          <Text style={styles.compassN}>N</Text>
          <Text style={styles.compassArrow}>▲</Text>
        </View>
      ) : null}

      {points.length === 0 && !compact ? (
        <View style={styles.hint}>
          <Text style={styles.hintText}>Bắt đầu hành trình để vẽ đường đi</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: colors.line,
    backgroundColor: colors.topo,
  },
  compass: {
    position: 'absolute',
    top: 10,
    right: 12,
    alignItems: 'center',
    backgroundColor: 'rgba(250,251,242,0.85)',
    borderRadius: 14,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  compassN: { fontSize: 11, fontWeight: '800', color: colors.forest },
  compassArrow: { fontSize: 14, color: colors.trail, marginTop: -2 },
  hint: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hintText: {
    backgroundColor: 'rgba(250,251,242,0.9)',
    color: colors.forest,
    fontWeight: '700',
    fontSize: 13,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
});