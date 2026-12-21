import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import ProfileForm from './components/ProfileForm';
import ProfileCard from './components/ProfileCard';
import ConfirmModal from './components/ConfirmModal';
import { loadProfile, saveProfile, removeProfile } from './storage/profileStorage';
import { colors } from './theme';

export default function App() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);
  const [banner, setBanner] = useState('');
  const timer = useRef(null);

  // Tự động đọc hồ sơ đã lưu khi mở ứng dụng
  useEffect(() => {
    (async () => {
      const saved = await loadProfile();
      setProfile(saved);
      setLoading(false);
    })();
    return () => clearTimeout(timer.current);
  }, []);

  const showBanner = (text) => {
    setBanner(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setBanner(''), 2200);
  };

  const handleSubmit = async (data) => {
    const isUpdate = !!profile;
    await saveProfile(data);
    setProfile(data);
    setEditing(false);
    showBanner(isUpdate ? 'Đã cập nhật hồ sơ' : 'Đã lưu hồ sơ');
  };

  const handleDelete = async () => {
    await removeProfile();
    setProfile(null);
    setEditing(false);
    setConfirmVisible(false);
    showBanner('Đã xóa hồ sơ');
  };

  const showCard = profile && !editing;

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="dark-content" />
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.scroll}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.container}>
              <Text style={styles.kicker}>PROFILE APP</Text>
              <Text style={styles.title}>Hồ sơ cá nhân</Text>

              {banner ? (
                <View style={styles.banner}>
                  <Text style={styles.bannerText}>✓  {banner}</Text>
                </View>
              ) : null}

              {loading ? (
                <ActivityIndicator
                  size="large"
                  color={colors.teal}
                  style={{ marginTop: 40 }}
                />
              ) : showCard ? (
                <ProfileCard
                  profile={profile}
                  onEdit={() => setEditing(true)}
                  onDelete={() => setConfirmVisible(true)}
                />
              ) : (
                <ProfileForm
                  key={editing ? 'edit' : 'new'}
                  initial={editing ? profile : null}
                  isEditing={editing}
                  onSubmit={handleSubmit}
                  onCancel={() => setEditing(false)}
                />
              )}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        <ConfirmModal
          visible={confirmVisible}
          title="Xóa hồ sơ?"
          message="Toàn bộ thông tin đã lưu sẽ bị xóa và không thể khôi phục."
          confirmText="Đồng ý xóa"
          cancelText="Hủy bỏ"
          onConfirm={handleDelete}
          onCancel={() => setConfirmVisible(false)}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: 18, alignItems: 'center' },
  container: { width: '100%', maxWidth: 520 },
  kicker: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 4,
    color: colors.muted,
    marginTop: 6,
  },
  title: { fontSize: 32, fontWeight: '800', color: colors.teal, marginBottom: 16 },
  banner: {
    backgroundColor: colors.ok,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  bannerText: { color: colors.white, fontWeight: '700', fontSize: 14 },
});