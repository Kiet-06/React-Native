import { Text, View } from 'react-native';
import Module from './Module';
import Segmented from './Segmented';
import { useSettings } from '../context/SettingsContext';

export default function LanguageCard() {
  const { settings, update, colors: c, fs, t } = useSettings();

  const options = [
    { key: 'vi', label: 'Tiếng Việt' },
    { key: 'en', label: 'English' },
  ];

  return (
    <Module code="M3" title={t('language')}>
      <Segmented options={options} value={settings.language} onChange={(v) => update({ language: v })} />
      <View style={{ marginTop: 10 }}>
        <Text style={{ fontSize: fs(12), color: c.muted }}>{t('languageHint')}</Text>
      </View>
    </Module>
  );
}