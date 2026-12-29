import { Pressable, Text, View } from 'react-native';
import { useSettings } from '../context/SettingsContext';

// options: [{ key, label, labelSize? }]
export default function Segmented({ options, value, onChange }) {
  const { colors: c, fs } = useSettings();

  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: c.well,
        borderRadius: 14,
        padding: 4,
        gap: 4,
      }}
    >
      {options.map((o) => {
        const on = o.key === value;
        return (
          <Pressable
            key={o.key}
            onPress={() => onChange(o.key)}
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              paddingVertical: 10,
              borderRadius: 11,
              backgroundColor: on ? c.accent : 'transparent',
            }}
          >
            <Text
              style={{
                fontSize: o.labelSize || fs(14),
                fontWeight: '800',
                color: on ? c.onAccent : c.muted,
              }}
            >
              {o.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}