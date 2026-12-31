import { Platform } from 'react-native';
import {
  getDatabase,
  getWebData,
  saveWebData,
} from './Database';

const validateStudent = (student) => {
  const code = String(student.code || '').trim();
  const fullname = String(student.fullname || '').trim();
  const email = String(student.email || '').trim();
  const phone = String(student.phone || '').trim();
  const score = Number(student.score);

  if (!code) {
    throw new Error('Vui lòng nhập mã sinh viên.');
  }

  if (!fullname) {
    throw new Error('Vui lòng nhập họ tên.');
  }

  if (!student.class_id) {
    throw new Error('Vui lòng chọn lớp.');
  }

  if (!Number.isFinite(score) || score < 0 || score > 10) {
    throw new Error('Điểm phải nằm trong khoảng từ 0 đến 10.');
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error('Email không hợp lệ.');
  }
};

const normalizeStudent = (student) => ({
  class_id: Number(student.class_id),
  code: String(student.code || '').trim(),
  fullname: String(student.fullname || '').trim(),
  email: String(student.email || '').trim(),
  phone: String(student.phone || '').trim(),
  score: Number(student.score),
});

export const getAllStudents = async ({
  search = '',
  classId = 'all',
  sort = 'name',
} = {}) => {
  const db = await getDatabase();

  if (Platform.OS === 'web') {
    const data = getWebData();
    const keyword = String(search || '').trim().toLowerCase();

    let students = data.students.map((student) => {
      const classItem = data.classes.find(
        (item) => item.id === student.class_id
      );

      return {
        ...student,
        class_name: classItem ? classItem.name : 'Chưa có lớp',
      };
    });

    if (keyword) {
      students = students.filter(
        (student) =>
          student.code.toLowerCase().includes(keyword) ||
          student.fullname.toLowerCase().includes(keyword)
      );
    }

    if (classId !== 'all') {
      students = students.filter(
        (student) => student.class_id === Number(classId)
      );
    }

    if (sort === 'score') {
      students.sort((a, b) => b.score - a.score);
    } else if (sort === 'scoreAsc') {
      students.sort((a, b) => a.score - b.score);
    } else {
      students.sort((a, b) =>
        a.fullname.localeCompare(b.fullname, 'vi')
      );
    }

    return students;
  }

  let sql = `
    SELECT
      s.*,
      c.name AS class_name
    FROM students s
    INNER JOIN classes c ON s.class_id = c.id
    WHERE 1 = 1
  `;

  const params = [];

  if (String(search || '').trim()) {
    sql += `
      AND (
        s.code LIKE ?
        OR s.fullname LIKE ?
      )
    `;

    const keyword = `%${String(search).trim()}%`;
    params.push(keyword, keyword);
  }

  if (classId !== 'all') {
    sql += ' AND s.class_id = ?';
    params.push(Number(classId));
  }

  const sortOptions = {
    name: 's.fullname COLLATE NOCASE ASC',
    score: 's.score DESC',
    scoreAsc: 's.score ASC',
  };

  sql += ` ORDER BY ${sortOptions[sort] || sortOptions.name}`;

  return await db.getAllAsync(sql, ...params);
};

export const getStudentById = async (id) => {
  const db = await getDatabase();

  if (Platform.OS === 'web') {
    const data = getWebData();

    const student = data.students.find(
      (item) => item.id === Number(id)
    );

    if (!student) {
      return null;
    }

    const classItem = data.classes.find(
      (item) => item.id === student.class_id
    );

    return {
      ...student,
      class_name: classItem ? classItem.name : 'Chưa có lớp',
    };
  }

  return await db.getFirstAsync(
    `SELECT s.*, c.name AS class_name
     FROM students s
     JOIN classes c ON s.class_id = c.id
     WHERE s.id = ?`,
    id
  );
};

export const addStudent = async (student) => {
  const db = await getDatabase();

  validateStudent(student);
  const cleanStudent = normalizeStudent(student);

  if (Platform.OS === 'web') {
    const data = getWebData();

    const duplicated = data.students.some(
      (item) => item.code.toLowerCase() === cleanStudent.code.toLowerCase()
    );

    if (duplicated) {
      throw new Error('Mã sinh viên đã tồn tại.');
    }

    const classExists = data.classes.some(
      (item) => item.id === cleanStudent.class_id
    );

    if (!classExists) {
      throw new Error('Lớp không tồn tại.');
    }

    data.students.push({
      id: data.nextStudentId++,
      ...cleanStudent,
    });

    saveWebData(data);
    return;
  }

  try {
    await db.runAsync(
      `INSERT INTO students
       (class_id, code, fullname, email, phone, score)
       VALUES (?, ?, ?, ?, ?, ?)`,
      cleanStudent.class_id,
      cleanStudent.code,
      cleanStudent.fullname,
      cleanStudent.email,
      cleanStudent.phone,
      cleanStudent.score
    );
  } catch (error) {
    if (String(error.message).toLowerCase().includes('unique')) {
      throw new Error('Mã sinh viên đã tồn tại.');
    }

    throw error;
  }
};

export const updateStudent = async (id, student) => {
  const db = await getDatabase();

  validateStudent(student);
  const cleanStudent = normalizeStudent(student);

  if (Platform.OS === 'web') {
    const data = getWebData();

    const duplicated = data.students.some(
      (item) =>
        item.id !== Number(id) &&
        item.code.toLowerCase() === cleanStudent.code.toLowerCase()
    );

    if (duplicated) {
      throw new Error('Mã sinh viên đã được sử dụng.');
    }

    const classExists = data.classes.some(
      (item) => item.id === cleanStudent.class_id
    );

    if (!classExists) {
      throw new Error('Lớp không tồn tại.');
    }

    const index = data.students.findIndex(
      (item) => item.id === Number(id)
    );

    if (index === -1) {
      throw new Error('Không tìm thấy sinh viên.');
    }

    data.students[index] = {
      id: Number(id),
      ...cleanStudent,
    };

    saveWebData(data);
    return;
  }

  try {
    await db.runAsync(
      `UPDATE students
       SET class_id = ?,
           code = ?,
           fullname = ?,
           email = ?,
           phone = ?,
           score = ?
       WHERE id = ?`,
      cleanStudent.class_id,
      cleanStudent.code,
      cleanStudent.fullname,
      cleanStudent.email,
      cleanStudent.phone,
      cleanStudent.score,
      id
    );
  } catch (error) {
    if (String(error.message).toLowerCase().includes('unique')) {
      throw new Error('Mã sinh viên đã được sử dụng.');
    }

    throw error;
  }
};

export const deleteStudent = async (id) => {
  const db = await getDatabase();

  if (Platform.OS === 'web') {
    const data = getWebData();

    data.students = data.students.filter(
      (item) => item.id !== Number(id)
    );

    saveWebData(data);
    return;
  }

  await db.runAsync(
    'DELETE FROM students WHERE id = ?',
    id
  );
};

export const getStudentStatistics = async () => {
  const db = await getDatabase();

  if (Platform.OS === 'web') {
    const data = getWebData();

    const totalStudents = data.students.length;

    const averageScore =
      totalStudents > 0
        ? data.students.reduce(
            (sum, student) => sum + Number(student.score),
            0
          ) / totalStudents
        : 0;

    const classes = data.classes.map((classItem) => {
      const students = data.students.filter(
        (student) => student.class_id === classItem.id
      );

      const average =
        students.length > 0
          ? students.reduce(
              (sum, student) => sum + Number(student.score),
              0
            ) / students.length
          : 0;

      return {
        ...classItem,
        student_count: students.length,
        average_score: Number(average.toFixed(2)),
      };
    });

    classes.sort((a, b) => b.average_score - a.average_score);

    return {
      totalStudents,
      averageScore: Number(averageScore.toFixed(2)),
      totalClasses: classes.length,
      classes,
    };
  }

  const total = await db.getFirstAsync(`
    SELECT
      COUNT(*) AS total_students,
      COALESCE(ROUND(AVG(score), 2), 0) AS average_score
    FROM students
  `);

  const classes = await db.getAllAsync(`
    SELECT
      c.id,
      c.name,
      COUNT(s.id) AS student_count,
      COALESCE(ROUND(AVG(s.score), 2), 0) AS average_score
    FROM classes c
    LEFT JOIN students s ON c.id = s.class_id
    GROUP BY c.id, c.name
    ORDER BY average_score DESC
  `);

  return {
    totalStudents: total.total_students,
    averageScore: total.average_score,
    totalClasses: classes.length,
    classes,
  };
};