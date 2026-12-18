import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { FavoritesProvider } from './context/FavoritesContext';
import HomeScreen from './screens/HomeScreen';
import FavoritesScreen from './screens/FavoritesScreen';
import ProfileScreen from './screens/ProfileScreen';
import DetailScreen from './screens/DetailScreen';
import { AboutScreen, SettingsScreen, ContactScreen } from './screens/InfoScreens';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

const TAB_ICONS = { 'Trang chủ': 'home', 'Yêu thích': 'heart', 'Cá nhân': 'person' };

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#0E7490',
        tabBarIcon: ({ color, size }) => <Ionicons name={TAB_ICONS[route.name]} size={size} color={color} />,
      })}
    >
      <Tab.Screen name="Trang chủ" component={HomeScreen} />
      <Tab.Screen name="Yêu thích" component={FavoritesScreen} />
      <Tab.Screen name="Cá nhân" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function ExploreStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen name="Detail" component={DetailScreen} options={{ title: 'Chi tiết địa điểm', headerTintColor: '#0E7490' }} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <FavoritesProvider>
        <NavigationContainer>
          <Drawer.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: '#0E7490' },
              headerTintColor: '#fff',
              drawerActiveTintColor: '#0E7490',
            }}
          >
            <Drawer.Screen name="Khám phá" component={ExploreStack}
              options={{ headerShown: false, drawerIcon: ({ color, size }) => <Ionicons name="compass" size={size} color={color} /> }} />
            <Drawer.Screen name="Giới thiệu" component={AboutScreen}
              options={{ drawerIcon: ({ color, size }) => <Ionicons name="information-circle" size={size} color={color} /> }} />
            <Drawer.Screen name="Cài đặt" component={SettingsScreen}
              options={{ drawerIcon: ({ color, size }) => <Ionicons name="settings" size={size} color={color} /> }} />
            <Drawer.Screen name="Liên hệ" component={ContactScreen}
              options={{ drawerIcon: ({ color, size }) => <Ionicons name="call" size={size} color={color} /> }} />
          </Drawer.Navigator>
        </NavigationContainer>
      </FavoritesProvider>
    </SafeAreaProvider>
  );
}