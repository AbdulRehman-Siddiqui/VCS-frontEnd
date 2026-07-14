import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Alert } from 'react-native';
import api from '../../api/client';
import { colors } from '../../theme/colors';
import Card from '../../components/Card';
import Button from '../../components/Button';
import LoadingView from '../../components/LoadingView';

export default function MyApplicationsScreen({ navigation }) {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadApplications();
    });
    return unsubscribe;
  }, [navigation]);

  async function loadApplications(isRefresh = false) {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    try {
      const res = await api.get('/volunteer/applications');
      setApplications(res.data);
    } catch (error) {
      Alert.alert('Error', 'Could not load applications');
    }
    setLoading(false);
    setRefreshing(false);
  }

  async function handleWithdraw(id) {
    try {
      await api.delete('/volunteer/applications/' + id);
      loadApplications();
    } catch (error) {
      Alert.alert('Error', 'Could not withdraw');
    }
  }

  function getStatusTheme(status) {
    if (status === 'accepted') {
      return { text: '#16A34A', bg: '#F0FDF4', border: '#DCFCE7' };
    }
    if (status === 'rejected') {
      return { text: '#DC2626', bg: '#FEF2FE', border: '#FEE2E2' };
    }
    return { text: '#D97706', bg: '#FEF3C7', border: '#FEF3C7' };
  }

  function renderItem({ item }) {
    const statusTheme = getStatusTheme(item.status);
    return (
      <Card>
        <Text style={styles.title}>{item.opportunity ? item.opportunity.title : 'Opportunity'}</Text>
        <Text style={styles.org}>
          {item.opportunity && item.opportunity.organization ? item.opportunity.organization.organizationName : ''}
        </Text>
        <View style={styles.statusRow}>
          <View style={[styles.statusBadge, { backgroundColor: statusTheme.bg, borderColor: statusTheme.border }]}>
            <Text style={[styles.statusText, { color: statusTheme.text }]}>
              {item.status.toUpperCase()}
            </Text>
          </View>
        </View>
        {item.status === 'pending' ? (
          <View>
            <View style={styles.cardDivider} />
            <View style={styles.withdrawContainer}>
              <Button title="Withdraw Application" outline color={colors.danger} onPress={() => handleWithdraw(item._id)} />
            </View>
          </View>
        ) : null}
      </Card>
    );
  }

  return (
    <View style={styles.container}>
      {loading ? (
        <LoadingView />
      ) : (
        <FlatList
          data={applications}
          keyExtractor={(item) => item._id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          onRefresh={() => loadApplications(true)}
          refreshing={refreshing}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.empty}>You have not applied to anything yet.</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  list: { padding: 16 },
  title: { fontSize: 18, fontWeight: '700', color: colors.text, letterSpacing: -0.2 },
  org: { fontSize: 13, fontWeight: '600', color: colors.primary, marginTop: 2, marginBottom: 12 },
  statusRow: { flexDirection: 'row', marginBottom: 4 },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusText: { fontSize: 11, fontWeight: '700', letterSpacing: 0.2 },
  cardDivider: {
    height: 1.2,
    backgroundColor: '#EEF2F6',
    marginVertical: 12,
  },
  withdrawContainer: { marginTop: 4 },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', marginTop: 80 },
  empty: { textAlign: 'center', color: colors.textMuted, fontSize: 15 },
});
