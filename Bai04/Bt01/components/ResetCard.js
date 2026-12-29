import { Pressable, Text } from 'react-native';
import Module from './Module';
import { useSettings } from '../context/SettingsContext';
import { confirmAction } from '../utils/dialog';

export default function ResetCard({ onDone }) {
  const { reset, colors: c, fs, t } = useSettings();

  const handleReset = async () => {
    // Hộp thoại xác nhận trước khi đặt lại
    const ok = await confirmAction(
      t('resetTitle'),
      t('resetMessage'),
      t('resetConfirm'),
      t('cancel')
    );
    if (!ok) return;
    await reset();
    onDone(t('resetDone'));
  };

  return (
    <Module code="M5" title={t('reset')}>
      <Text style={{ fontSize: fs(13), color: c.muted, marginBottom: 14 }}>{t('resetDesc')}</Text>
      <Pressable
        onPress={handleReset}
        style={({ pressed }) => ({
          borderWidth: 2,
          borderColor: c.danger,
          backgroundColor: pressed ? c.dangerBg : 'transparent',
          borderRadius: 14,
          paddingVertical: 13,
          alignItems: 'center',
        })}
      >
        <Text style={{ fontSize: fs(15), fontWeight: '800', color: c.danger }}>
          ↺  {t('resetButton')}
        </Text>
      </Pressable>
    </Module>
  );
}