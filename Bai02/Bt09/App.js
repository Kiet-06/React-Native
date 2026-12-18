import React, { useState } from 'react';
import { View, StatusBar, Platform, StyleSheet } from 'react-native';
import { useFonts } from 'expo-font';
import { PatrickHand_400Regular } from '@expo-google-fonts/patrick-hand';
import {
  BeVietnamPro_400Regular,
  BeVietnamPro_600SemiBold,
  BeVietnamPro_700Bold,
} from '@expo-google-fonts/be-vietnam-pro';
import GridPaper from './components/GridPaper';
import DeckSelectScreen from './screens/DeckSelectScreen';
import StudyScreen from './screens/StudyScreen';

export default function App() {
  const [deck, setDeck] = useState(null);
  const [loaded, error] = useFonts({
    PatrickHand_400Regular,
    BeVietnamPro_400Regular,
    BeVietnamPro_600SemiBold,
    BeVietnamPro_700Bold,
  });

  if (!loaded && !error) return null;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <GridPaper />
      {deck ? (
        <StudyScreen key={deck.id} deck={deck} onExit={() => setDeck(null)} />
      ) : (
        <DeckSelectScreen onSelect={setDeck} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FCFDFF',
    paddingTop: Platform.select({ android: StatusBar.currentHeight || 24, ios: 50, default: 16 }),
  },
});