import { registerRootComponent } from 'expo';
import { Text, View } from 'react-native';

function App() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Text>ExpoModulesCore Swift 6.2 repro</Text>
    </View>
  );
}

registerRootComponent(App);
