import { useState } from 'react';
import { Text } from 'react-native';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './screens/HomeScreen';
import ListScreen from './screens/ListScreen';
import DetailScreen from './screens/DetailScreen';
import ProfileScreen from './screens/ProfileScreen';
import { Saved } from './data';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();
const theme = { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: '#f4f6f8' } };
const icon = (emoji) => () => <Text style={{ fontSize: 20 }}>{emoji}</Text>;

function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#111827',
        tabBarActiveBackgroundColor: '#e2e8f0',
        tabBarItemStyle: { borderRadius: 20 },
        tabBarLabelStyle: { fontSize: 13, fontWeight: 'bold' },
        tabBarStyle: { height: 72, margin: 10, padding: 6, borderRadius: 26 },
      }}>
      <Tab.Screen name="Trang chủ" component={HomeScreen} options={{ tabBarIcon: icon('🏠') }} />
      <Tab.Screen name="Danh sách" component={ListScreen} options={{ tabBarIcon: icon('🗺️') }} />
      <Tab.Screen name="Cá nhân" component={ProfileScreen} options={{ tabBarIcon: icon('🎒') }} />
    </Tab.Navigator>
  );
}

export default function App() {
  const [saved, setSaved] = useState([]);
  const toggle = (id) =>
    setSaved(saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id]);

  return (
    <Saved.Provider value={{ saved, toggle }}>
      <NavigationContainer theme={theme}>
        <Stack.Navigator>
          <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
          <Stack.Screen name="Chi tiết" component={DetailScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </Saved.Provider>
  );
}