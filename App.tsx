import React from 'react';
import { SafeAreaView, StatusBar } from 'react-native';
import TodoScreen from './src/screens/TodoScreen';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F5F5F5' }}>
      <StatusBar barStyle="dark-content" />
      <TodoScreen />
    </SafeAreaView>
  );
}
