import 'react-native-gesture-handler';
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { MainNavigator } from './src/navigation/MainNavigator';
import { useFonts } from 'expo-font';
import { ThemeProvider } from './src/context/ThemeContext';

export default function App() {
  const [fontsLoaded] = useFonts({
    // Add custom premium fonts here if needed
  });

  // Even if fonts are not loaded, we can continue with system fonts
  // to avoid blocking the user experience in this demo.

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <MainNavigator />
        <StatusBar style="auto" />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
