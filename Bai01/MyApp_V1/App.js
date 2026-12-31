import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
} from 'react-native';

import HomeScreen from './screens/HomeScreen';
import SkillsScreen from './screens/SkillsScreen';
import ProjectsScreen from './screens/ProjectsScreen';
import ContactScreen from './screens/ContactScreen';

import BottomNavigation from './components/BottomNavigation';

import theme from './constants/theme';

export default function App() {
  const [activeScreen, setActiveScreen] = useState('home');

  // Hiển thị màn hình tương ứng
  const renderScreen = () => {
    switch (activeScreen) {
      case 'home':
        return <HomeScreen />;

      case 'skills':
        return <SkillsScreen />;

      case 'projects':
        return <ProjectsScreen />;

      case 'contact':
        return <ContactScreen />;

      default:
        return <HomeScreen />;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={theme.colors.primary}
      />

      {/* Nội dung màn hình */}
      <View style={styles.screen}>
        {renderScreen()}
      </View>

      {/* Thanh điều hướng */}
      <BottomNavigation
        activeScreen={activeScreen}
        onNavigate={setActiveScreen}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },

  screen: {
    flex: 1,
  },
});