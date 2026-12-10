import { createContext } from 'react';

export const Saved = createContext();
export const PLACES = [
  { id: 'HAN', name: 'Hà Nội', icon: '🏯', color: '#c2410c', days: 3, text: 'Phố cổ, Hồ Gươm và phở sáng.' },
  { id: 'HUI', name: 'Huế', icon: '👑', color: '#7e22ce', days: 2, text: 'Đại Nội, lăng tẩm và sông Hương.' },
  { id: 'DAD', name: 'Đà Nẵng', icon: '🌉', color: '#0369a1', days: 3, text: 'Cầu Rồng và biển Mỹ Khê.' },
  { id: 'DLI', name: 'Đà Lạt', icon: '🌲', color: '#15803d', days: 3, text: 'Đồi thông, sương sớm và cà phê.' },
  { id: 'PQC', name: 'Phú Quốc', icon: '🏝️', color: '#0f766e', days: 4, text: 'Bãi biển cát trắng và hoàng hôn.' },
];