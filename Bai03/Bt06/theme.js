export const colors = {
  bg: '#F3ECDD',
  paper: '#FFFDF6',
  ink: '#2B2A33',
  muted: '#8B8577',
  line: '#E4DAC3',
  margin: '#F0B8B0',
  gold: '#F2B01E',
  danger: '#D8493A',
  ok: '#2E7D5B',
  white: '#FFFFFF',
};

export const CATEGORIES = [
  { key: 'work', label: 'Công việc', color: '#3F6FD8' },
  { key: 'study', label: 'Học tập', color: '#2E9D78' },
  { key: 'personal', label: 'Cá nhân', color: '#D9573F' },
  { key: 'idea', label: 'Ý tưởng', color: '#8A5CC9' },
];

export const catOf = (key) =>
  CATEGORIES.find((c) => c.key === key) || CATEGORIES[2];