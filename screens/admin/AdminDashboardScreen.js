import React, { useState, useEffect, useContext, useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, ActivityIndicator, Alert, Platform, Animated } from 'react-native';
import api from '../../api/client';
import { AuthContext } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import Button from '../../components/Button';
import LoadingView from '../../components/LoadingView';

export default function AdminDashboardScreen({ navigation }) {
  const { logout } = useContext(AuthContext);
  const { theme } = useTheme();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const pulseAnim = useRef(new Animated.Value(0.06)).current;

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadStats();
    });
    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 0.18,
          duration: 4500,
          useNativeDriver: Platform.OS !== 'web',
        }),
        Animated.timing(pulseAnim, {
          toValue: 0.06,
          duration: 4500,
          useNativeDriver: Platform.OS !== 'web',
        }),
      ])
    ).start();
  }, []);

  async function loadStats() {
    setLoading(true);
    try {
      const res = await api.get('/admin/stats');
      setStats(res.data);
    } catch (error) {
      Alert.alert('Error', 'Could not load stats');
    }
    setLoading(false);
  }

  if (loading) {
    return <LoadingView />;
  }

  const themedStyles = styles(theme);

  return (
    <View style={themedStyles.mainContainer}>
      <Animated.View style={[themedStyles.backgroundGlow, { opacity: pulseAnim }]} />
      <ScrollView style={themedStyles.container} contentContainerStyle={themedStyles.content} showsVerticalScrollIndicator={false}>
        <Text style={themedStyles.heading}>Admin Portal</Text>
        <Text style={themedStyles.subheading}>System overview and configuration</Text>

        <Text style={themedStyles.sectionTitle}>Overview</Text>
        <View style={themedStyles.statsGrid}>
          <View style={themedStyles.statCard}>
            <Text style={themedStyles.statNumber}>{stats ? stats.users : 0}</Text>
            <Text style={themedStyles.statLabel}>Total Users</Text>
          </View>
          <View style={themedStyles.statCard}>
            <Text style={themedStyles.statNumber}>{stats ? stats.organizations : 0}</Text>
            <Text style={themedStyles.statLabel}>Orgs</Text>
          </View>
          <View style={themedStyles.statCard}>
            <Text style={themedStyles.statNumber}>{stats ? stats.opportunities : 0}</Text>
            <Text style={themedStyles.statLabel}>Events</Text>
          </View>
        </View>

        <Text style={themedStyles.sectionTitle}>Management</Text>
        <View style={themedStyles.actionList}>
          <TouchableOpacity style={themedStyles.actionRow} onPress={() => navigation.navigate('AdminUsers')} activeOpacity={0.7}>
            <Text style={themedStyles.actionRowText}>Manage Users</Text>
            <Text style={themedStyles.chevron}>→</Text>
          </TouchableOpacity>
          <View style={themedStyles.divider} />
          <TouchableOpacity style={themedStyles.actionRow} onPress={() => navigation.navigate('AdminOrgs')} activeOpacity={0.7}>
            <Text style={themedStyles.actionRowText}>Manage Organizations</Text>
            <Text style={themedStyles.chevron}>→</Text>
          </TouchableOpacity>
          <View style={themedStyles.divider} />
          <TouchableOpacity style={themedStyles.actionRow} onPress={() => navigation.navigate('AdminOpportunities')} activeOpacity={0.7}>
            <Text style={themedStyles.actionRowText}>Manage Opportunities</Text>
            <Text style={themedStyles.chevron}>→</Text>
          </TouchableOpacity>
          <View style={themedStyles.divider} />
          <TouchableOpacity style={themedStyles.actionRow} onPress={() => navigation.navigate('Settings')} activeOpacity={0.7}>
            <Text style={themedStyles.actionRowText}>Settings & Theme</Text>
            <Text style={themedStyles.chevron}>→</Text>
          </TouchableOpacity>
        </View>

        <View style={themedStyles.logoutContainer}>
          <Button title="Log Out" onPress={logout} outline color={theme.danger} />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = (theme) => StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: theme.background, position: 'relative' },
  backgroundGlow: {
    position: 'absolute',
    top: -100,
    right: -100,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: theme.primary,
    pointerEvents: 'none',
    ...(Platform.OS === 'web' ? { filter: 'blur(100px)' } : {}),
  },
  container: { flex: 1 },
  content: { padding: 24, paddingBottom: 40, zIndex: 10 },
  heading: { fontSize: 28, fontWeight: '800', color: theme.primaryDark, letterSpacing: -0.5 },
  subheading: { fontSize: 14, color: theme.textMuted, marginTop: 4, marginBottom: 28 },
  sectionTitle: { fontSize: 14, fontWeight: '700', color: theme.primary, textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 12 },
  statsGrid: { flexDirection: 'row', gap: 12, marginBottom: 28 },
  statCard: {
    flex: 1,
    backgroundColor: theme.card,
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.border,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
  },
  statNumber: { fontSize: 24, fontWeight: '800', color: theme.text },
  statLabel: { fontSize: 11, fontWeight: '600', color: theme.textMuted, marginTop: 4 },
  actionList: {
    backgroundColor: theme.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.border,
    paddingVertical: 8,
    marginBottom: 28,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 20,
  },
  actionRowText: { fontSize: 15, fontWeight: '600', color: theme.text },
  chevron: { fontSize: 16, color: theme.textMuted, fontWeight: '600' },
  divider: { height: 1, backgroundColor: theme.border, marginHorizontal: 20 },
  logoutContainer: { marginTop: 8 },
});
