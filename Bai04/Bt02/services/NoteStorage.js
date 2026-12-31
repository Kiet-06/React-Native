
import { Platform } from 'react-native';

const NOTES_KEY = 'notebook_notes';
const BACKUP_KEY = 'notebook_backup';

function validateNotes(data) {
  return (
    Array.isArray(data) &&
    data.every(note =>
      note &&
      typeof note.id === 'string' &&
      typeof note.title === 'string' &&
      typeof note.content === 'string' &&
      typeof note.category === 'string'
    )
  );
}

// Đọc dữ liệu
export async function loadNotes() {
  try {
    const raw = localStorage.getItem(NOTES_KEY);

    if (!raw) return [];

    const data = JSON.parse(raw);

    if (!validateNotes(data)) {
      throw new Error('Dữ liệu ghi chú không hợp lệ');
    }

    return data;
  } catch (error) {
    console.log('Lỗi đọc dữ liệu:', error);
    return [];
  }
}

// Lưu dữ liệu
export async function saveNotes(notes) {
  if (!validateNotes(notes)) {
    throw new Error('Dữ liệu ghi chú không hợp lệ');
  }

  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
}

// Sao lưu dữ liệu
export async function backupNotes(notes) {
  if (!validateNotes(notes)) {
    throw new Error('Dữ liệu sao lưu không hợp lệ');
  }

  localStorage.setItem(BACKUP_KEY, JSON.stringify(notes));
}

// Khôi phục dữ liệu
export async function restoreNotes() {
  const raw = localStorage.getItem(BACKUP_KEY);

  if (!raw) {
    throw new Error('Chưa có bản sao lưu');
  }

  const data = JSON.parse(raw);

  if (!validateNotes(data)) {
    throw new Error('File sao lưu không hợp lệ');
  }

  await saveNotes(data);

  return data;
}
