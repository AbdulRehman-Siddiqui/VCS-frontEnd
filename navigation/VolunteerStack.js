import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from '../context/ThemeContext';
import OpportunityListScreen from '../screens/volunteer/OpportunityListScreen';
import OpportunityDetailScreen from '../screens/volunteer/OpportunityDetailScreen';
import MyApplicationsScreen from '../screens/volunteer/MyApplicationsScreen';
import VolunteerProfileScreen from '../screens/volunteer/VolunteerProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Stack = createNativeStackNavigator();

export default function VolunteerStack() {
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.primary },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen name="Opportunities" component={OpportunityListScreen} options={{ title: 'Opportunities' }} />
      <Stack.Screen name="OpportunityDetail" component={OpportunityDetailScreen} options={{ title: 'Details' }} />
      <Stack.Screen name="MyApplications" component={MyApplicationsScreen} options={{ title: 'My Applications' }} />
      <Stack.Screen name="VolunteerProfile" component={VolunteerProfileScreen} options={{ title: 'My Profile' }} />
      <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
    </Stack.Navigator>
  );
}
