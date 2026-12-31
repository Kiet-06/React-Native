import { Platform } from 'react-native';
import { getDatabase, getWebData, saveWebData } from './Database';

export const getAllClasses = async () => {
  const db = await getDatabase();

  if (Platform.OS === 'web') {
    const data = getWebData();

    return data.classes
      .map((classItem) => {
        const students = data.students.filter(
          (student) => student.class_id === classItem.id
        );

        const average =
          students.length > 0
            ? students.reduce((sum, student) => sum + Number(student.score), 0) /
              students.length
            : 0;

        return {
          ...classItem,
          student_count: students.length,
          average_score: Number(average.toFixed(2)),
        };
      })
      .sort((a, b) => b.id - a.id);
  }

  return await db.getAllAsync(`
    SELECT
      c.id,
      c.name,
      COUNT(s.id) AS student_count,
      COALESCE(ROUND(AVG(s.score), 2), 0) AS average_score
    FROM classes c
    LEFT JOIN students s ON c.id = s.class_id
    GROUP BY c.id, c.name
    ORDER BY c.id DESC
  `);
};

export const addClass = async (name) => {
  const db = await getDatabase();
  const cleanName = String(name || '').trim();

  if (!cleanName) {
    throw new Error('Tên lớp không được để trống.');
  }

  if (Platform.OS === 'web') {
    const data = getWebData();

    if (
      data.classes.some(
        (item) => item.name.toLowerCase() === cleanName.toLowerCase()
      )
    ) {
      throw new Error('Tên lớp đã tồn tại.');
    }

    data.classes.push({
      id: data.nextClassId++,
      name: cleanName,
    });

    saveWebData(data);
    return;
  }

  await db.runAsync(
    'INSERT INTO classes (name) VALUES (?)',
    cleanName
  );
};

export const updateClass = async (id, name) => {
  const db = await getDatabase();
  const cleanName = String(name || '').trim();

  if (!cleanName) {
    throw new Error('Tên lớp không được để trống.');
  }

  if (Platform.OS === 'web') {
    const data = getWebData();

    const duplicated = data.classes.some(
      (item) =>
        item.id !== Number(id) &&
        item.name.toLowerCase() === cleanName.toLowerCase()
    );

    if (duplicated) {
      throw new Error('Tên lớp đã tồn tại.');
    }

    const classItem = data.classes.find(
      (item) => item.id === Number(id)
    );

    if (classItem) {
      classItem.name = cleanName;
    }

    saveWebData(data);
    return;
  }

  await db.runAsync(
    'UPDATE classes SET name = ? WHERE id = ?',
    cleanName,
    id
  );
};

export const deleteClass = async (id) => {
  const db = await getDatabase();

  if (Platform.OS === 'web') {
    const data = getWebData();

    data.classes = data.classes.filter(
      (item) => item.id !== Number(id)
    );

    // Xóa luôn sinh viên thuộc lớp đó
    data.students = data.students.filter(
      (student) => student.class_id !== Number(id)
    );

    saveWebData(data);
    return;
  }

  await db.runAsync(
    'DELETE FROM classes WHERE id = ?',
    id
  );
};