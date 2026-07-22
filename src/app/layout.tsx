import React from 'react';
import { ActivityIndicator, View } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAuth } from '../context/AuthContext';

import { useTheme } from '../context/ThemeContext';

import Login from './auth/login';
import SignUp from './auth/signup';
import ProfileSetup from './auth/ProfileSetup';
import TabNavigator from './tabs/TabNavigator';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  const { user, loading } = useAuth();

  const { theme } = useTheme();

  const { colors } = theme;

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: colors.background,
        }}
      >
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'fade',
          contentStyle: {
            backgroundColor: colors.background,
          },
        }}
      >
        {!user ? (
          <>
            <Stack.Screen name="Login" component={Login} />

            <Stack.Screen name="SignUp" component={SignUp} />
          </>
        ) : (
          <>
            <Stack.Screen name="Tabs" component={TabNavigator} />

            <Stack.Screen name="ProfileSetup" component={ProfileSetup} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
