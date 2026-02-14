import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import AppNavigator from './src/navigation/AppNavigator';
import { AuthProvider } from './src/context/AuthContext';
import { BookingProvider } from './src/context/BookingContext';
import './src/i18n';

export default function App() {
  return (
    <AuthProvider>
      <BookingProvider>
        <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
          <NavigationContainer>
            <AppNavigator />
            <StatusBar style="dark" />
          </NavigationContainer>
        </SafeAreaView>
      </BookingProvider>
    </AuthProvider>
  );
}
