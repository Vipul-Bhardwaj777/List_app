import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { MainStack } from './src/navigation/MainStack';

const App: React.FC = () => (
  <GestureHandlerRootView style={{ flex: 1 }}>
    <SafeAreaProvider>
      <MainStack />
    </SafeAreaProvider>
  </GestureHandlerRootView>
);

export default App;
