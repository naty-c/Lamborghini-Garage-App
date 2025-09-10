import { StatusBar } from 'expo-status-bar';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import GarageScreen from './src/screens/Garage/GarageScreen';
import RewardScreen from './src/screens/Reward/RewardScreen';
import { NavigationContainer } from '@react-navigation/native';

export type RootStackParamList = {
  Garage: undefined,
  Reward: undefined
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
      <NavigationContainer>
        <Stack.Navigator>
            <Stack.Screen 
              name="Garage" 
              component={GarageScreen} 
              options={{ headerShown: false }}
              />
            <Stack.Screen 
              name="Reward" 
              component={RewardScreen} 
              options={{
                headerShown: false,
                animation: "fade_from_bottom"}}
              />
        </Stack.Navigator>
        <StatusBar style="light" />
      </NavigationContainer>
  );
}
