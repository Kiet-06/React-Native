import { Platform } from 'react-native';
import { getWebData, saveWebData } from './Database';

export const seedDatabase = async (db) => {
  // Dữ liệu mẫu dành cho Web
  if (Platform.OS === 'web') {
    const data = getWebData();

    if (data.classes.length > 0) {
      return;
    }

    const classNames = [
      'Công nghệ thông tin K18',
      'Thiết kế đồ họa K18',
      'Quản trị mạng K18',
    ];

    const classes = classNames.map((name, index) => ({
      id: index + 1,
      name,
    }));

    const students = [
      ['SV001', 'Nguyễn Văn An', 'an@gmail.com', '0901000001', 8.5, 0],
      ['SV002', 'Trần Minh Bình', 'binh@gmail.com', '0901000002', 7.5, 0],
      ['SV003', 'Lê Hoàng Nam', 'nam@gmail.com', '0901000003', 9.0, 0],
      ['SV004', 'Phạm Gia Huy', 'huy@gmail.com', '0901000004', 6.5, 0],
      ['SV005', 'Đỗ Thành Long', 'long@gmail.com', '0901000005', 8.0, 0],
      ['SV006', 'Võ Minh Khang', 'khang@gmail.com', '0901000006', 7.0, 0],
      ['SV007', 'Nguyễn Đức Anh', 'duc@gmail.com', '0901000007', 8.8, 0],

      ['SV008', 'Trần Ngọc Mai', 'mai@gmail.com', '0901000008', 9.2, 1],
      ['SV009', 'Lê Thảo Vy', 'vy@gmail.com', '0901000009', 8.0, 1],
      ['SV010', 'Phạm Khánh Linh', 'linh@gmail.com', '0901000010', 9.5, 1],
      ['SV011', 'Đặng Minh Châu', 'chau@gmail.com', '0901000011', 7.8, 1],
      ['SV012', 'Nguyễn Bảo Ngọc', 'ngoc@gmail.com', '0901000012', 8.6, 1],
      ['SV013', 'Trương Hà My', 'my@gmail.com', '0901000013', 7.2, 1],

      ['SV014', 'Hoàng Quốc Việt', 'viet@gmail.com', '0901000014', 8.1, 2],
      ['SV015', 'Bùi Thanh Tùng', 'tung@gmail.com', '0901000015', 7.9, 2],
      ['SV016', 'Nguyễn Nhật Minh', 'minh@gmail.com', '0901000016', 9.1, 2],
      ['SV017', 'Đinh Tuấn Kiệt', 'kiet@gmail.com', '0901000017', 6.8, 2],
      ['SV018', 'Phan Anh Dũng', 'dung@gmail.com', '0901000018', 8.4, 2],
      ['SV019', 'Lý Hoàng Phúc', 'phuc@gmail.com', '0901000019', 7.6, 2],
      ['SV020', 'Cao Minh Đức', 'minhduc@gmail.com', '0901000020', 8.9, 2],
    ];

    const studentRows = students.map((student, index) => {
      const [code, fullname, email, phone, score, classIndex] = student;

      return {
        id: index + 1,
        class_id: classes[classIndex].id,
        code,
        fullname,
        email,
        phone,
        score,
      };
    });

    saveWebData({
      classes,
      students: studentRows,
      nextClassId: classes.length + 1,
      nextStudentId: studentRows.length + 1,
    });

    return;
  }

  // Dữ liệu mẫu dành cho Android/iOS
  const result = await db.getFirstAsync(
    'SELECT COUNT(*) AS total FROM classes'
  );

  if (result.total > 0) {
    return;
  }

  const classes = [
    'Công nghệ thông tin K18',
    'Thiết kế đồ họa K18',
    'Quản trị mạng K18',
  ];

  for (const name of classes) {
    await db.runAsync(
      'INSERT INTO classes (name) VALUES (?)',
      name
    );
  }

  const classRows = await db.getAllAsync(
    'SELECT id, name FROM classes ORDER BY id ASC'
  );

  const students = [
    ['SV001', 'Nguyễn Văn An', 'an@gmail.com', '0901000001', 8.5, 0],
    ['SV002', 'Trần Minh Bình', 'binh@gmail.com', '0901000002', 7.5, 0],
    ['SV003', 'Lê Hoàng Nam', 'nam@gmail.com', '0901000003', 9.0, 0],
    ['SV004', 'Phạm Gia Huy', 'huy@gmail.com', '0901000004', 6.5, 0],
    ['SV005', 'Đỗ Thành Long', 'long@gmail.com', '0901000005', 8.0, 0],
    ['SV006', 'Võ Minh Khang', 'khang@gmail.com', '0901000006', 7.0, 0],
    ['SV007', 'Nguyễn Đức Anh', 'duc@gmail.com', '0901000007', 8.8, 0],

    ['SV008', 'Trần Ngọc Mai', 'mai@gmail.com', '0901000008', 9.2, 1],
    ['SV009', 'Lê Thảo Vy', 'vy@gmail.com', '0901000009', 8.0, 1],
    ['SV010', 'Phạm Khánh Linh', 'linh@gmail.com', '0901000010', 9.5, 1],
    ['SV011', 'Đặng Minh Châu', 'chau@gmail.com', '0901000011', 7.8, 1],
    ['SV012', 'Nguyễn Bảo Ngọc', 'ngoc@gmail.com', '0901000012', 8.6, 1],
    ['SV013', 'Trương Hà My', 'my@gmail.com', '0901000013', 7.2, 1],

    ['SV014', 'Hoàng Quốc Việt', 'viet@gmail.com', '0901000014', 8.1, 2],
    ['SV015', 'Bùi Thanh Tùng', 'tung@gmail.com', '0901000015', 7.9, 2],
    ['SV016', 'Nguyễn Nhật Minh', 'minh@gmail.com', '0901000016', 9.1, 2],
    ['SV017', 'Đinh Tuấn Kiệt', 'kiet@gmail.com', '0901000017', 6.8, 2],
    ['SV018', 'Phan Anh Dũng', 'dung@gmail.com', '0901000018', 8.4, 2],
    ['SV019', 'Lý Hoàng Phúc', 'phuc@gmail.com', '0901000019', 7.6, 2],
    ['SV020', 'Cao Minh Đức', 'minhduc@gmail.com', '0901000020', 8.9, 2],
  ];

  for (const student of students) {
    const [code, fullname, email, phone, score, classIndex] = student;

    await db.runAsync(
      `INSERT INTO students
       (class_id, code, fullname, email, phone, score)
       VALUES (?, ?, ?, ?, ?, ?)`,
      classRows[classIndex].id,
      code,
      fullname,
      email,
      phone,
      score
    );
  }
};