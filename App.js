import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import LoginClinicaScreen from './src/screens/LoginClinicaScreen';
import CadastroClinicaScreen from './src/screens/CadastroClinicaScreen';
import DashboardClinicaScreen from './src/screens/DashboardClinicaScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="LoginClinica" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="LoginClinica" component={LoginClinicaScreen} />
        <Stack.Screen name="CadastroClinica" component={CadastroClinicaScreen} />
        <Stack.Screen name="DashboardClinica" component={DashboardClinicaScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}