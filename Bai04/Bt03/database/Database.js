import { Platform } from 'react-native';
import * as SQLite from 'expo-sqlite';

const STORAGE_KEY = 'student_manager_web_db_v1';

let database = null;

const createEmptyData = () => ({
  classes: [],
  students: [],
  nextClassId: 1,
  nextStudentId: 1,
});

// Đọc dữ liệu trên Web
export const getWebData = () => {
  if (Platform.OS !== 'web') {
    return createEmptyData();
  }

  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) {
      return createEmptyData();
    }

    const parsed = JSON.parse(savedData);

    return {
      classes: parsed.classes || [],
      students: parsed.students || [],
      nextClassId: parsed.nextClassId || 1,
      nextStudentId: parsed.nextStudentId || 1,
    };
  } catch (error) {
    console.error('Không thể đọc dữ liệu:', error);
    return createEmptyData();
  }
};

// Lưu dữ liệu trên Web
export const saveWebData = (data) => {
  if (Platform.OS === 'web') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }
};

export const getDatabase = async () => {
  if (Platform.OS === 'web') {
    return { isWeb: true };
  }

  if (!database) {
    database = await SQLite.openDatabaseAsync('student_manager.db');
  }

  return database;
};

export const initializeDatabase = async () => {
  const db = await getDatabase();

  // Web sử dụng localStorage
  if (Platform.OS === 'web') {
    const data = getWebData();
    saveWebData(data);
    return db;
  }

  // Android và iOS sử dụng SQLite
  await db.execAsync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS classes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      class_id INTEGER NOT NULL,
      code TEXT NOT NULL UNIQUE,
      fullname TEXT NOT NULL,
      email TEXT,
      phone TEXT,
      score REAL NOT NULL DEFAULT 0,
      FOREIGN KEY (class_id)
        REFERENCES classes(id)
        ON DELETE CASCADE
    );
  `);

  return db;
};