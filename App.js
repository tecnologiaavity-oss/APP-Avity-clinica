import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import WelcomeScreen from './src/screens/WelcomeScreen';
import LoginProviderScreen from './src/screens/LoginProviderScreen';
import CadastroProviderScreen from './src/screens/CadastroProviderScreen';
import HomeClinicScreen from './src/screens/clinic/HomeClinicScreen';
import HomeGymScreen from './src/screens/gym/HomeGymScreen';
import HomeLabScreen from './src/screens/lab/HomeLabScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Welcome" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="LoginProvider" component={LoginProviderScreen} />
        <Stack.Screen name="CadastroProvider" component={CadastroProviderScreen} />
        <Stack.Screen name="HomeClinic" component={HomeClinicScreen} />
        <Stack.Screen name="HomeGym" component={HomeGymScreen} />
        <Stack.Screen name="HomeLab" component={HomeLabScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}