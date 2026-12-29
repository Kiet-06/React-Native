import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, ScrollView, StatusBar, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { SettingsProvider, useSettings } from './context/SettingsContext';
import ProfileCard from './components/ProfileCard';
import AppearanceCard from './components/AppearanceCard';
import LanguageCard from './components/LanguageCard';
import NotificationCard from './components/NotificationCard';
import ResetCard from './components/ResetCard';

const pad = (n) => String(n).padStart(2, '0');
const formatTime = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;

function Screen() {
  const { ready, settings, restored, savedAt, colors: c, fs, t } = useSettings();
  const [toast, setToast] = useState('');
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const showToast = (text) => {
    setToast(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(''), 2000);
  };

  // Chờ đọc xong cấu hình để không bị nháy sai giao diện
  if (!ready) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', backgroundColor: '#E9E3D4' }}>
        <ActivityIndicator size="large" color="#F0501E" />
      </View>
    );
  }

  let status = `○ ${t('fresh')}`;
  if (savedAt) status = `● ${t('savedAt')} ${formatTime(savedAt)}`;
  else if (restored) status = `↺ ${t('restored')}`;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: c.bg }}>
      <StatusBar barStyle={settings.theme === 'dark' ? 'light-content' : 'dark-content'} />

      <ScrollView contentContainerStyle={{ padding: 18, paddingBottom: 60, alignItems: 'center' }}>
        <View style={{ width: '100%', maxWidth: 560, gap: 14 }}>
          <View style={{ marginBottom: 4 }}>
            <Text style={{ fontSize: fs(11), fontWeight: '800', letterSpacing: 4, color: c.muted }}>
              {t('kicker')}
            </Text>
            <Text style={{ fontSize: fs(32), fontWeight: '800', color: c.ink, marginTop: 2 }}>
              {t('title')}
            </Text>
            <View
              style={{
                alignSelf: 'flex-start',
                marginTop: 10,
                backgroundColor: c.card,
                borderWidth: 1.5,
                borderColor: c.line,
                borderRadius: 14,
                paddingHorizontal: 12,
                paddingVertical: 6,
              }}
            >
              <Text style={{ fontSize: fs(12), fontWeight: '700', color: c.ok }}>{status}</Text>
            </View>
          </View>

          <ProfileCard />
          <AppearanceCard />
          <LanguageCard />
          <NotificationCard />
          <ResetCard onDone={showToast} />
        </View>
      </ScrollView>

      {toast ? (
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            bottom: 36,
            alignSelf: 'center',
            backgroundColor: c.ink,
            borderRadius: 20,
            paddingHorizontal: 18,
            paddingVertical: 10,
          }}
        >
          <Text style={{ color: c.bg, fontWeight: '700', fontSize: fs(14) }}>{toast}</Text>
        </View>
      ) : null}
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <Screen />
      </SettingsProvider>
    </SafeAreaProvider>
  );
}