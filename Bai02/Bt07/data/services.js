// ===== DỮ LIỆU DỊCH VỤ SPA =====
// emoji, bg, circle: dùng để vẽ ảnh minh họa cho từng dịch vụ
export const SERVICES = [
  {
    id: '1',
    name: 'Massage body thư giãn',
    duration: '60 phút',
    price: 250000,
    emoji: '💆',
    bg: '#CCFBF1',
    circle: '#5EEAD4',
    description: 'Massage toàn thân bằng tinh dầu thiên nhiên, giúp giảm căng thẳng, mệt mỏi và thư giãn cơ bắp.',
  },
  {
    id: '2',
    name: 'Massage đá nóng',
    duration: '75 phút',
    price: 350000,
    emoji: '🪨',
    bg: '#E7E5E4',
    circle: '#A8A29E',
    description: 'Dùng đá bazan nóng kết hợp massage, giúp làm ấm cơ thể, giảm đau mỏi vai gáy và lưng.',
  },
  {
    id: '3',
    name: 'Chăm sóc da mặt',
    duration: '75 phút',
    price: 320000,
    emoji: '🧴',
    bg: '#FCE7F3',
    circle: '#F9A8D4',
    description: 'Làm sạch sâu, tẩy tế bào chết, đắp mặt nạ dưỡng ẩm giúp da sáng mịn và căng khỏe.',
  },
  {
    id: '4',
    name: 'Tẩy tế bào chết body',
    duration: '60 phút',
    price: 280000,
    emoji: '🛁',
    bg: '#DBEAFE',
    circle: '#93C5FD',
    description: 'Tẩy da chết toàn thân bằng muối biển và thảo mộc, giúp da mềm mịn, đều màu.',
  },
  {
    id: '5',
    name: 'Xông hơi thảo dược',
    duration: '45 phút',
    price: 180000,
    emoji: '🧖',
    bg: '#DCFCE7',
    circle: '#86EFAC',
    description: 'Xông hơi với các loại thảo dược tự nhiên, giúp thải độc, thông thoáng cơ thể và ngủ ngon hơn.',
  },
  {
    id: '6',
    name: 'Chăm sóc móng tay',
    duration: '50 phút',
    price: 150000,
    emoji: '💅',
    bg: '#FFE4E6',
    circle: '#FDA4AF',
    description: 'Ngâm tay, cắt dũa, dưỡng da tay và sơn gel theo màu bạn chọn.',
  },
];

// Các khung giờ có thể đặt
export const TIME_SLOTS = [
  '08:00', '09:00', '10:00', '11:00',
  '13:30', '14:30', '15:30', '16:30', '18:00',
];

// Định dạng giá: 250000 -> 250.000đ
export const formatPrice = (price) =>
  String(price).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + 'đ';

// Tạo danh sách n ngày liên tiếp bắt đầu từ hôm nay
const DAY_NAMES = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

export function getNextDays(n = 7) {
  const result = [];
  for (let i = 0; i < n; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const dd = String(d.getDate()).padStart(2, '0');
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    result.push({
      key: `${d.getFullYear()}-${mm}-${dd}`,
      dayLabel: DAY_NAMES[d.getDay()],
      date: d.getDate(),
      full: `${dd}/${mm}/${d.getFullYear()}`,
    });
  }
  return result;
}