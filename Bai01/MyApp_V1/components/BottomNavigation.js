import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import theme from '../constants/theme';

const menus = [
  {
    id: 'home',
    title: 'Trang chủ',
    icon: 'home-outline',
    activeIcon: 'home',
  },
  {
    id: 'skills',
    title: 'Kỹ năng',
    icon: 'code-slash-outline',
    activeIcon: 'code-slash',
  },
  {
    id: 'projects',
    title: 'Dự án',
    icon: 'folder-outline',
    activeIcon: 'folder',
  },
  {
    id: 'contact',
    title: 'Liên hệ',
    icon: 'mail-outline',
    activeIcon: 'mail',
  },
];

export default function BottomNavigation({
  activeScreen,
  onNavigate,
}) {
  return (
    <View style={styles.container}>
      {menus.map((item) => {
        const active = activeScreen === item.id;

        return (
          <Pressable
            key={item.id}
            style={styles.menuItem}
            onPress={() => onNavigate(item.id)}
          >
            <Ionicons
              name={active ? item.activeIcon : item.icon}
              size={23}
              color={active ? theme.colors.secondary : '#94A3B8'}
            />

            <Text
              style={[
                styles.menuText,
                active && styles.activeText,
              ]}
            >
              {item.title}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingTop: 10,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    justifyContent: 'space-around',
  },
  menuItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  menuText: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 5,
  },
  activeText: {
    color: theme.colors.secondary,
    fontWeight: 'bold',
  },
});