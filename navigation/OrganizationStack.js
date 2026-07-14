import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useTheme } from '../context/ThemeContext';
import OrgDashboardScreen from '../screens/organization/OrgDashboardScreen';
import CreateOpportunityScreen from '../screens/organization/CreateOpportunityScreen';
import OrgApplicationsScreen from '../screens/organization/OrgApplicationsScreen';
import OrgProfileScreen from '../screens/organization/OrgProfileScreen';
import SearchVolunteersScreen from '../screens/organization/SearchVolunteersScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Stack = createNativeStackNavigator();

export default function OrganizationStack() {
  const { theme } = useTheme();

  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: theme.primary },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen name="OrgDashboard" component={OrgDashboardScreen} options={{ title: 'My Opportunities' }} />
      <Stack.Screen name="CreateOpportunity" component={CreateOpportunityScreen} options={{ title: 'Opportunity' }} />
      <Stack.Screen name="OrgApplications" component={OrgApplicationsScreen} options={{ title: 'Applicants' }} />
      <Stack.Screen name="OrgProfile" component={OrgProfileScreen} options={{ title: 'Org Profile' }} />
      <Stack.Screen name="SearchVolunteers" component={SearchVolunteersScreen} options={{ title: 'Find Volunteers' }} />
      <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
    </Stack.Navigator>
  );
}
