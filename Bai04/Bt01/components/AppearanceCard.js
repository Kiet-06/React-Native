import { Text, View } from 'react-native';
import Module from './Module';
import Segmented from './Segmented';
import { useSettings } from '../context/SettingsContext';

export default function AppearanceCard() {
  const { settings, update, colors: c, fs, t, scale } = useSettings();

  const themeOptions = [
    { key: 'light', label: `☀  ${t('light')}` },
    { key: 'dark', label: `☾  ${t('dark')}` },
  ];

  // Chữ "A" của mỗi nút có kích thước thật tăng dần
  const fontOptions = [
    { key: 'small', label: 'A', labelSize: 13 },
    { key: 'medium', label: 'A', labelSize: 16 },
    { key: 'large', label: 'A', labelSize: 20 },
    { key: 'xlarge', label: 'A', labelSize: 24 },
  ];

  const fontNames = {
    small: t('fontSmall'),
    medium: t('fontMedium'),
    large: t('fontLarge'),
    xlarge: t('fontXlarge'),
  };

  const labelStyle = { fontSize: fs(10), fontWeight: '800', letterSpacing: 2, color: c.muted };

  return (
    <Module code="M2" title={t('appearance')}>
      <Text style={labelStyle}>{t('theme')}</Text>
      <View style={{ marginTop: 8, marginBottom: 18 }}>
        <Segmented
          options={themeOptions}
          value={settings.theme}
          onChange={(v) => update({ theme: v })}
        />
      </View>

      <Text style={labelStyle}>{t('fontSize')}</Text>
      <View style={{ marginTop: 8 }}>
        <Segmented
          options={fontOptions}
          value={settings.fontSize}
          onChange={(v) => update({ fontSize: v })}
        />
      </View>
      <Text style={{ fontSize: fs(12), color: c.muted, marginTop: 8, fontWeight: '700' }}>
        {fontNames[settings.fontSize]} · {Math.round(scale * 100)}%
      </Text>

      <Text style={[labelStyle, { marginTop: 18 }]}>{t('preview')}</Text>
      <View
        style={{
          marginTop: 8,
          backgroundColor: c.well,
          borderRadius: 14,
          borderWidth: 1.5,
          borderStyle: 'dashed',
          borderColor: c.line,
          padding: 14,
        }}
      >
        <Text style={{ fontSize: fs(18), fontWeight: '800', color: c.ink }}>
          {t('previewTitle')}
        </Text>
        <Text style={{ fontSize: fs(14), color: c.muted, marginTop: 6, lineHeight: fs(21) }}>
          {t('previewText')}
        </Text>
      </View>
    </Module>
  );
}