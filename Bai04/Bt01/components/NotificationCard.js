import { Switch, Text, View } from 'react-native';
import Module from './Module';
import { useSettings } from '../context/SettingsContext';

function ToggleRow({ label, desc, value, onChange, disabled, last }) {
  const { colors: c, fs } = useSettings();

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        borderBottomWidth: last ? 0 : 1,
        borderBottomColor: c.line,
        opacity: disabled ? 0.45 : 1,
      }}
    >
      <View style={{ flex: 1, paddingRight: 12 }}>
        <Text style={{ fontSize: fs(16), fontWeight: '700', color: c.ink }}>{label}</Text>
        <Text style={{ fontSize: fs(12), color: c.muted, marginTop: 2 }}>{desc}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        disabled={disabled}
        trackColor={{ false: c.line, true: c.accent }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

export default function NotificationCard() {
  const { settings, updateNotification, colors: c, fs, t } = useSettings();
  const n = settings.notifications;

  return (
    <Module code="M4" title={t('notifications')}>
      <ToggleRow
        label={t('push')}
        desc={t('pushDesc')}
        value={n.push}
        onChange={(v) => updateNotification('push', v)}
      />
      <ToggleRow
        label={t('sound')}
        desc={t('soundDesc')}
        value={n.sound}
        disabled={!n.push}
        onChange={(v) => updateNotification('sound', v)}
      />
      <ToggleRow
        label={t('vibrate')}
        desc={t('vibrateDesc')}
        value={n.vibrate}
        disabled={!n.push}
        onChange={(v) => updateNotification('vibrate', v)}
      />
      <ToggleRow
        label={t('mail')}
        desc={t('mailDesc')}
        value={n.email}
        disabled={!n.push}
        last
        onChange={(v) => updateNotification('email', v)}
      />

      {!n.push ? (
        <Text style={{ fontSize: fs(12), color: c.danger, fontWeight: '700', marginTop: 10 }}>
          ⚠ {t('pushOff')}
        </Text>
      ) : null}
    </Module>
  );
}