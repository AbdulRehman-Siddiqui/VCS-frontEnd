import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors, navHeaderOptions } from '../theme/colors';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={navHeaderOptions}
    >
      <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Volunteer Collaboration System' }} />
      <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Create Account' }} />
    </Stack.Navigator>
  );
}
