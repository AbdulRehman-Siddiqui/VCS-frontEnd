import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import api, { getErrorMessage } from '../../api/client';
import { colors } from '../../theme/colors';
import Card from '../../components/Card';
import LoadingView from '../../components/LoadingView';

export default function OrgApplicationsScreen({ route }) {
  const { id } = route.params;
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadApplications();
  }, []);

  async function loadApplications(isRefresh = false) {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    try {
      const res = await api.get('/organization/opportunities/' + id + '/applications');
      setApplications(res.data);
    } catch (error) {
      Alert.alert('Error', 'Could not load applicants');
    }
    setLoading(false);
    setRefreshing(false);
  }

  async function updateStatus(appId, status) {
    try {
      await api.put('/organization/applications/' + appId + '/status', { status });
      loadApplications();
    } catch (error) {
      const message = getErrorMessage(error, 'Could not update');
      Alert.alert('Error', message);
    }
  }

  function getStatusTheme(status) {
    if (status === 'accepted') {
      return { text: '#16A34A', bg: '#F0FDF4', border: '#DCFCE7' };
    }
    if (status === 'rejected') {
      return { text: '#DC2626', bg: '#FEF2F2', border: '#FEE2E2' };
    }
    return { text: '#D97706', bg: '#FEF3C7', border: '#FDE68A' };
  }

  function renderItem({ item }) {
    const statusTheme = getStatusTheme(item.status);
    return (
      <Card>
        <Text style={styles.name}>{item.volunteer ? item.volunteer.name : 'Volunteer'}</Text>
        <Text style={styles.email}>{item.volunteer ? item.volunteer.email : ''}</Text>
        
        <View style={styles.badgeRow}>
          <View style={[styles.statusBadge, { backgroundColor: statusTheme.bg, borderColor: statusTheme.border }]}>
            <Text style={[styles.statusText, { color: statusTheme.text }]}>
              {item.status.toUpperCase()}
            </Text>
          </View>
        </View>

        {item.status === 'pending' ? (
          <View>
            <View style={styles.cardDivider} />
            <View style={styles.row}>
              <TouchableOpacity 
                style={[styles.button, styles.acceptButton]} 
                onPress={() => updateStatus(item._id, 'accepted')}
                activeOpacity={0.8}
              >
                <Text style={styles.acceptButtonText}>Accept</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.button, styles.rejectButton]} 
                onPress={() => updateStatus(item._id, 'rejected')}
                activeOpacity={0.8}
              >
                <Text style={styles.rejectButtonText}>Reject</Text>
              </TouchableOpacity>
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
              <Text style={styles.empty}>No applicants yet.</Text>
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
  name: { fontSize: 18, fontWeight: '700', color: colors.text, letterSpacing: -0.2 },
  email: { fontSize: 14, color: colors.textMuted, marginTop: 2, marginBottom: 12 },
  badgeRow: { flexDirection: 'row', marginBottom: 12 },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusText: { fontSize: 10, fontWeight: '700', letterSpacing: 0.2 },
  cardDivider: {
    height: 1.2,
    backgroundColor: '#EEF2F6',
    marginVertical: 12,
  },
  row: { flexDirection: 'row', gap: 10, marginTop: 4 },
  button: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.2,
  },
  acceptButton: {
    backgroundColor: '#ECFDF5',
    borderColor: '#D1FAE5',
  },
  acceptButtonText: { color: '#059669', fontWeight: '700', fontSize: 13 },
  rejectButton: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FEE2E2',
  },
  rejectButtonText: { color: '#DC2626', fontWeight: '700', fontSize: 13 },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', marginTop: 80 },
  empty: { textAlign: 'center', color: colors.textMuted, fontSize: 15 },
});
