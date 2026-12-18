
import React from 'react';

import { createNativeStackNavigator }
  from '@react-navigation/native-stack';

import { NavigationContainer }
  from '@react-navigation/native';

import HomeScreen from '../screens/HomeScreen';
import ProductDetail from '../screens/ProductDetail';
import CartScreen from '../screens/CartScreen';
import CheckoutScreen from '../screens/CheckoutScreen';

import CartBadge from '../components/CartBadge';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Home"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#171A19'
          },

          headerTintColor: '#FFFFFF',

          headerTitleStyle: {
            fontWeight: '800',
            fontSize: 16
          },

          headerShadowVisible: false,

          contentStyle: {
            backgroundColor: '#F2EFE7'
          }
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            headerShown: false
          }}
        />

        <Stack.Screen
          name="ProductDetail"
          component={ProductDetail}
          options={{
            title: 'Chi tiết sản phẩm'
          }}
        />

        <Stack.Screen
          name="Cart"
          component={CartScreen}
          options={{
            title: 'Giỏ hàng',
            headerRight: () => <CartBadge />
          }}
        />

        <Stack.Screen
          name="Checkout"
          component={CheckoutScreen}
          options={{
            title: 'Thanh toán'
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
