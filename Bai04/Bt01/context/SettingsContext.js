import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { DEFAULTS, loadSettings, saveSettings } from '../storage/settingsStorage';
import { lightColors, darkColors, FONT_SCALES } from '../theme';
import { STRINGS } from '../i18n/strings';

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULTS);
  const [ready, setReady] = useState(false);
  const [restored, setRestored] = useState(false);
  const [savedAt, setSavedAt] = useState(null);
  const skipFirstSave = useRef(true);

  // 1) Mở ứng dụng: tự động khôi phục cấu hình đã lưu
  useEffect(() => {
    let alive = true;
    (async () => {
      const { settings: saved, found } = await loadSettings();
      if (!alive) return;
      setSettings(saved);
      setRestored(found);
      setReady(true);
    })();
    return () => {
      alive = false;
    };
  }, []);

  // 2) Mỗi lần cấu hình thay đổi: tự động lưu bằng AsyncStorage
  useEffect(() => {
    if (!ready) return undefined;
    if (skipFirstSave.current) {
      skipFirstSave.current = false; // bỏ qua lần nạp đầu tiên
      return undefined;
    }
    const id = setTimeout(async () => {
      await saveSettings(settings);
      setSavedAt(new Date());
    }, 300);
    return () => clearTimeout(id);
  }, [settings, ready]);

  const update = (patch) => setSettings((prev) => ({ ...prev, ...patch }));

  const updateNotification = (key, value) =>
    setSettings((prev) => ({
      ...prev,
      notifications: { ...prev.notifications, [key]: value },
    }));

  // Khôi phục cài đặt mặc định và lưu ngay
  const reset = async () => {
    setSettings(DEFAULTS);
    await saveSettings(DEFAULTS);
    setSavedAt(new Date());
    setRestored(false);
  };

  const value = useMemo(() => {
    const scale = FONT_SCALES[settings.fontSize] || 1;
    return {
      settings,
      ready,
      restored,
      savedAt,
      update,
      updateNotification,
      reset,
      scale,
      colors: settings.theme === 'dark' ? darkColors : lightColors,
      t: (key) => (STRINGS[settings.language] || STRINGS.vi)[key] || key,
      fs: (size) => Math.round(size * scale),
    };
  }, [settings, ready, restored, savedAt]);

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  return useContext(SettingsContext);
}