import { useCallback, useEffect, useState } from 'react';
import { AppState, Platform } from 'react-native';
import * as Location from 'expo-location';

// Trên Web, thử đọc vị trí thật và lấy thông báo lỗi gốc
async function probeWeb() {
  if (Platform.OS !== 'web') return { ok: false, message: '' };
  try {
    await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    return { ok: true, message: '' };
  } catch (e) {
    return { ok: false, message: String((e && e.message) || e) };
  }
}

// status: checking | undetermined | granted | denied
export function usePermission() {
  const [perm, setPerm] = useState({ status: 'checking', canAskAgain: true, detail: '' });

  const apply = (r, detail = '') =>
    setPerm({
      status: r.granted ? 'granted' : r.status === 'denied' ? 'denied' : 'undetermined',
      canAskAgain: r.canAskAgain !== false,
      detail,
    });

  const setGranted = () => setPerm({ status: 'granted', canAskAgain: true, detail: '' });

  // Xử lý kết quả quyền: nếu chưa được cấp thì thử đọc vị trí thật trên Web
  const resolve = async (r) => {
    if (r.granted) {
      apply(r);
      return true;
    }
    const probe = await probeWeb();
    if (probe.ok) {
      setGranted();
      return true;
    }
    apply(r, probe.message);
    return false;
  };

  const check = useCallback(async () => {
    try {
      await resolve(await Location.getForegroundPermissionsAsync());
    } catch (e) {
      setPerm({ status: 'denied', canAskAgain: false, detail: String((e && e.message) || e) });
    }
  }, []);

  const request = useCallback(async () => {
    try {
      return await resolve(await Location.requestForegroundPermissionsAsync());
    } catch (e) {
      const probe = await probeWeb();
      if (probe.ok) {
        setGranted();
        return true;
      }
      setPerm({
        status: 'denied',
        canAskAgain: false,
        detail: probe.message || String((e && e.message) || e),
      });
      return false;
    }
  }, []);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const r = await Location.getForegroundPermissionsAsync();
        if (!alive) return;
        if (r.granted) {
          apply(r);
          return;
        }
        const probe = await probeWeb();
        if (!alive) return;
        if (probe.ok) {
          setGranted();
          return;
        }
        if (r.status === 'undetermined' && r.canAskAgain !== false) {
          await request(); // hiện hộp thoại xin quyền của hệ thống
        } else {
          apply(r, probe.message);
        }
      } catch (e) {
        if (alive) await check();
      }
    })();

    // Quay lại app thì kiểm tra lại quyền
    const sub = AppState.addEventListener('change', (next) => {
      if (next === 'active') check();
    });
    return () => {
      alive = false;
      sub.remove();
    };
  }, []);

  return { ...perm, request, check };
}