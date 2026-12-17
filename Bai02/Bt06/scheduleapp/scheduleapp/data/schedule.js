// Khóa: 0 = Thứ 2, 1 = Thứ 3, ..., 6 = Chủ nhật
export const SCHEDULE = {
  0: [
    { id: '1', subject: 'Lập trình React Native', room: 'P.A203', time: '07:30 - 09:30', teacher: 'ThS. Nguyễn Văn An', color: '#4F46E5' },
    { id: '2', subject: 'Cơ sở dữ liệu', room: 'P.B105', time: '09:45 - 11:45', teacher: 'TS. Trần Thị Bình', color: '#059669' },
  ],
  1: [
    { id: '3', subject: 'Lập trình NodeJS', room: 'Lab 3', time: '13:00 - 15:00', teacher: 'ThS. Lê Minh Cường', color: '#D97706' },
  ],
  2: [
    { id: '4', subject: 'Tiếng Anh chuyên ngành', room: 'P.A101', time: '07:30 - 09:00', teacher: 'Cô Phạm Thu Dung', color: '#DB2777' },
    { id: '5', subject: 'Toán rời rạc', room: 'P.C201', time: '09:15 - 11:15', teacher: 'TS. Hoàng Văn Em', color: '#0891B2' },
  ],
  3: [
    { id: '6', subject: 'Mạng máy tính', room: 'P.B302', time: '13:00 - 15:30', teacher: 'ThS. Vũ Thị Hà', color: '#7C3AED' },
  ],
  4: [
    { id: '7', subject: 'Công nghệ phần mềm', room: 'P.A305', time: '07:30 - 10:00', teacher: 'TS. Đặng Quốc Khánh', color: '#DC2626' },
  ],
  5: [], // Thứ 7: không có lịch
  6: [], // Chủ nhật: không có lịch
};

export const DAY_LABELS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];

// getDay() của JS: 0 = Chủ nhật, nên đổi lại để 0 = Thứ 2
export const getTodayIndex = () => (new Date().getDay() + 6) % 7;

// Tạo 7 ngày của tuần hiện tại, bắt đầu từ Thứ 2
export function getWeekDays() {
  const today = new Date();
  const monday = new Date(today);
  monday.setDate(today.getDate() - getTodayIndex());

  return DAY_LABELS.map((label, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return { index: i, label, date: d.getDate(), month: d.getMonth() + 1 };
  });
}