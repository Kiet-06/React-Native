import { Text, View } from 'react-native';
import { useSettings } from '../context/SettingsContext';

function Screw({ style }) {
  const { colors: c } = useSettings();
  return (
    <View
      style={[
        { position: 'absolute', width: 7, height: 7, borderRadius: 4, backgroundColor: c.line },
        style,
      ]}
    />
  );
}

export default function Module({ code, title, children }) {
  const { colors: c, fs } = useSettings();

  return (
    <View
      style={{
        backgroundColor: c.card,
        borderRadius: 20,
        borderWidth: 1.5,
        borderColor: c.line,
        padding: 18,
        paddingTop: 22,
      }}
    >
      <Screw style={{ top: 8, left: 8 }} />
      <Screw style={{ top: 8, right: 8 }} />
      <Screw style={{ bottom: 8, left: 8 }} />
      <Screw style={{ bottom: 8, right: 8 }} />

      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 16 }}>
        <View
          style={{
            width: 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: c.led,
            marginRight: 8,
          }}
        />
        <Text style={{ fontSize: fs(11), fontWeight: '800', letterSpacing: 2, color: c.muted }}>
          {code}
        </Text>
        <Text style={{ fontSize: fs(16), fontWeight: '800', color: c.ink, marginLeft: 10 }}>
          {title}
        </Text>
      </View>

      {children}
    </View>
  );
}