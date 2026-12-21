const pad = (n) => String(n).padStart(2, '0');

export function formatTime(d) {
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

export function formatDate(d) {
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
}

// Tên loại kết nối bằng tiếng Việt
export function typeLabel(type, details) {
  switch (type) {
    case 'wifi':
      return 'Wi-Fi';
    case 'cellular': {
      const gen = details && details.cellularGeneration;
      return gen ? `Dữ liệu di động (${gen.toUpperCase()})` : 'Dữ liệu di động';
    }
    case 'ethernet':
      return 'Ethernet';
    case 'bluetooth':
      return 'Bluetooth';
    case 'vpn':
      return 'VPN';
    case 'none':
      return 'Không có kết nối';
    case 'other':
      return 'Kết nối khác';
    default:
      return 'Không xác định';
  }
}