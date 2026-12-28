const R = 6371000; // bán kính Trái Đất (mét)
const rad = (d) => (d * Math.PI) / 180;
const pad = (n) => String(n).padStart(2, '0');

// Chuyển dữ liệu của expo-location thành điểm đơn giản
export function toPoint(loc) {
  return {
    lat: loc.coords.latitude,
    lng: loc.coords.longitude,
    accuracy: loc.coords.accuracy,
    altitude: loc.coords.altitude,
    speed: loc.coords.speed,
    time: loc.timestamp,
  };
}

// Khoảng cách giữa hai điểm (mét) theo công thức Haversine
export function haversine(a, b) {
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

export function totalDistance(points) {
  let t = 0;
  for (let i = 1; i < points.length; i += 1) {
    t += haversine(points[i - 1], points[i]);
  }
  return t;
}

export function formatDistance(m) {
  if (m < 1000) return `${Math.round(m)} m`;
  return `${(m / 1000).toFixed(2)} km`;
}

export function formatDuration(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

export function formatCoord(v) {
  return v == null ? '--' : v.toFixed(6);
}

export function formatClock(ts) {
  const d = new Date(ts);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

export function formatDateTime(ts) {
  const d = new Date(ts);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${formatClock(ts)}`;
}

export function formatShort(ts) {
  const d = new Date(ts);
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)} · ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

// Tốc độ trung bình (km/h)
export function avgSpeed(distance, ms) {
  if (ms <= 0) return 0;
  return distance / 1000 / (ms / 3600000);
}

// Giảm số điểm để lưu gọn
export function downsample(points, max = 200) {
  if (points.length <= max) return points;
  const step = (points.length - 1) / (max - 1);
  const out = [];
  for (let i = 0; i < max; i += 1) out.push(points[Math.round(i * step)]);
  return out;
}

// Mức độ chính xác của GPS
export function accuracyInfo(acc) {
  if (acc == null) return { level: 'none', label: 'Không rõ' };
  if (acc <= 15) return { level: 'good', label: 'Rất tốt' };
  if (acc <= 40) return { level: 'good', label: 'Tốt' };
  if (acc <= 100) return { level: 'ok', label: 'Trung bình' };
  return { level: 'poor', label: 'Kém' };
}

// Nội dung hành trình để sao chép và chia sẻ
export function buildShareText(trip) {
  const first = trip.points[0];
  const last = trip.points[trip.points.length - 1];
  const duration = trip.endedAt - trip.startedAt;
  const lines = [
    `🧭 ${trip.name}`,
    `Bắt đầu: ${formatDateTime(trip.startedAt)}`,
    `Kết thúc: ${formatDateTime(trip.endedAt)}`,
    `Thời gian: ${formatDuration(duration)}`,
    `Quãng đường: ${formatDistance(trip.distance)}`,
    `Tốc độ trung bình: ${avgSpeed(trip.distance, duration).toFixed(1)} km/h`,
    `Số điểm ghi nhận: ${trip.points.length}`,
  ];
  if (first) {
    lines.push(`Điểm đầu: ${formatCoord(first.lat)}, ${formatCoord(first.lng)}`);
  }
  if (last) {
    lines.push(`Điểm cuối: ${formatCoord(last.lat)}, ${formatCoord(last.lng)}`);
    lines.push(`Bản đồ: https://www.google.com/maps?q=${last.lat},${last.lng}`);
  }
  lines.push('— GPSApp');
  return lines.join('\n');
}