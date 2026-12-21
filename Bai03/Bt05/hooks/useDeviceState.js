import { useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { typeLabel } from '../utils/format';

const MAX_EVENTS = 5;

// onCleanup: hàm do component cha truyền vào, được gọi khi listener bị hủy
export function useDeviceState(onCleanup) {
  const [appState, setAppState] = useState(AppState.currentState);
  const [net, setNet] = useState({
    isConnected: null,
    isInternetReachable: null,
    type: 'unknown',
    details: null,
  });
  const [events, setEvents] = useState([]);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [updateCount, setUpdateCount] = useState(0);

  const wasBackground = useRef(false);
  const prevConnected = useRef(null);
  const prevType = useRef(null);
  const counter = useRef(0);

  // Mỗi lần listener nhận dữ liệu mới: ghi lại giờ và tăng bộ đếm
  const touch = () => {
    setLastUpdate(new Date());
    setUpdateCount((c) => c + 1);
  };

  // Thêm sự kiện mới lên đầu, chỉ giữ 5 sự kiện gần nhất
  const pushEvent = (kind, title, detail) => {
    counter.current += 1;
    const item = {
      id: String(counter.current),
      kind,
      title,
      detail,
      time: new Date(),
    };
    setEvents((old) => [item, ...old].slice(0, MAX_EVENTS));
  };

  useEffect(() => {
    pushEvent('start', 'Bắt đầu giám sát', 'Đã gắn 2 listener');

    // Listener 1: trạng thái ứng dụng (active, inactive, background)
    const appSub = AppState.addEventListener('change', (next) => {
      setAppState(next);
      touch();

      if (next === 'background') {
        wasBackground.current = true;
        pushEvent('background', 'Chuyển sang background', 'Ứng dụng chạy nền');
      } else if (next === 'active' && wasBackground.current) {
        wasBackground.current = false;
        pushEvent('foreground', 'Quay lại foreground', 'Ứng dụng hoạt động trở lại');
      }
    });

    // Listener 2: trạng thái kết nối mạng
    const unsubscribeNet = NetInfo.addEventListener((state) => {
      setNet({
        isConnected: state.isConnected,
        isInternetReachable: state.isInternetReachable,
        type: state.type,
        details: state.details,
      });
      touch();

      const connected = state.isConnected === true;
      const label = typeLabel(state.type, state.details);

      if (prevConnected.current !== null) {
        if (prevConnected.current !== connected) {
          pushEvent(
            connected ? 'online' : 'offline',
            connected ? 'Đã kết nối mạng' : 'Mất kết nối mạng',
            label
          );
        } else if (connected && prevType.current !== state.type) {
          pushEvent('network', 'Đổi loại kết nối', label);
        }
      }
      prevConnected.current = connected;
      prevType.current = state.type;
    });

    // Hủy cả hai listener khi component bị unmount
    return () => {
      appSub.remove();
      unsubscribeNet();
      console.log('[DeviceStateApp] Đã hủy listener AppState và NetInfo');
      if (onCleanup) onCleanup(new Date());
    };
  }, []);

  return { appState, net, events, lastUpdate, updateCount };
}