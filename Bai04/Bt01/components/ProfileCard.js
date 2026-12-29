import { useEffect, useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import Module from './Module';
import { useSettings } from '../context/SettingsContext';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function initialsOf(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  const first = parts[0][0];
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return (first + last).toUpperCase();
}

export default function ProfileCard() {
  const { settings, update, colors: c, fs, t } = useSettings();
  const [email, setEmail] = useState(settings.email);
  const [error, setError] = useState('');

  // Đồng bộ lại khi cấu hình đổi từ bên ngoài (khôi phục, đặt lại)
  useEffect(() => {
    setEmail(settings.email);
    setError('');
  }, [settings.email]);

  const onChangeEmail = (text) => {
    setEmail(text);
    const trimmed = text.trim();
    if (trimmed === '' || EMAIL_RE.test(trimmed)) {
      setError('');
      update({ email: trimmed });
    } else {
      setError(t('emailInvalid'));
    }
  };

  const inputStyle = {
    fontSize: fs(17),
    color: c.ink,
    paddingVertical: 8,
    borderBottomWidth: 2,
    borderBottomColor: c.line,
  };

  return (
    <Module code="M1" title={t('profile')}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 18 }}>
        <View
          style={{
            width: 62,
            height: 62,
            borderRadius: 31,
            backgroundColor: c.accent,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 14,
          }}
        >
          <Text style={{ fontSize: 24, fontWeight: '800', color: c.onAccent }}>
            {initialsOf(settings.name)}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={{ fontSize: fs(18), fontWeight: '800', color: c.ink }} numberOfLines={1}>
            {settings.name || t('noName')}
          </Text>
          <Text style={{ fontSize: fs(13), color: c.muted, marginTop: 2 }} numberOfLines={1}>
            {settings.email || t('noEmail')}
          </Text>
        </View>
      </View>

      <Text style={{ fontSize: fs(10), fontWeight: '800', letterSpacing: 2, color: c.muted }}>
        {t('name')}
      </Text>
      <TextInput
        value={settings.name}
        onChangeText={(text) => update({ name: text })}
        placeholder={t('namePlaceholder')}
        placeholderTextColor={c.muted}
        style={[inputStyle, { marginBottom: 16 }]}
      />

      <Text style={{ fontSize: fs(10), fontWeight: '800', letterSpacing: 2, color: c.muted }}>
        {t('email')}
      </Text>
      <TextInput
        value={email}
        onChangeText={onChangeEmail}
        placeholder={t('emailPlaceholder')}
        placeholderTextColor={c.muted}
        keyboardType="email-address"
        autoCapitalize="none"
        style={[inputStyle, error ? { borderBottomColor: c.danger } : null]}
      />
      {error ? (
        <Text style={{ color: c.danger, fontSize: fs(12), fontWeight: '700', marginTop: 4 }}>
          {error}
        </Text>
      ) : null}
    </Module>
  );
}