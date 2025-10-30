import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';
import './src/i18n';

import Home from './src/screens/Home';
import Surveyors from './src/screens/Surveyors';

const Stack = createNativeStackNavigator();

export default function App() {
  const { t } = useTranslation();
  const scheme = useColorScheme();

  const navTheme = {
    ...DefaultTheme,
    colors: {
      ...DefaultTheme.colors,
      background: scheme === 'dark' ? '#111827' : '#F2F4F7',
      text: scheme === 'dark' ? '#F9FAFB' : '#111827',
      primary: '#1B6B7A',
      card: scheme === 'dark' ? '#111827' : '#FFFFFF',
      border: '#E5E7EB',
      notification: '#FFD97D'
    }
  };

  return (
    <NavigationContainer theme={navTheme}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={Home} options={{ title: t('app.title') }} />
        <Stack.Screen name="Surveyors" component={Surveyors} options={{ title: t('surveyors.title') }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}