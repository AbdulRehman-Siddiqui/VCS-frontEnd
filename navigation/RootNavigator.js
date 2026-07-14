import React, { useContext } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import { colors } from '../theme/colors';
import AuthStack from './AuthStack';
import VolunteerStack from './VolunteerStack';
import OrganizationStack from './OrganizationStack';
import AdminStack from './AdminStack';

export default function RootNavigator() {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (!user) {
    return <AuthStack />;
  }

  if (user.role === 'volunteer') {
    return <VolunteerStack />;
  }

  if (user.role === 'organization') {
    return <OrganizationStack />;
  }

  if (user.role === 'admin') {
    return <AdminStack />;
  }

  return <AuthStack />;
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
  },
});
