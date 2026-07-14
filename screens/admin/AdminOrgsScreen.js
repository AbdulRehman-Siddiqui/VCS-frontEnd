import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Alert } from 'react-native';
import api from '../../api/client';
import { colors } from '../../theme/colors';
import Card from '../../components/Card';
import Button from '../../components/Button';
import LoadingView from '../../components/LoadingView';

export default function AdminOrgsScreen() {
  const [orgs, setOrgs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadOrgs();
  }, []);

  async function loadOrgs(isRefresh = false) {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    try {
      const res = await api.get('/admin/organizations');
      setOrgs(res.data);
    } catch (error) {
      Alert.alert('Error', 'Could not load organizations');
    }
    setLoading(false);
    setRefreshing(false);
  }

  async function handleVerify(id) {
    try {
      await api.put('/admin/verify-org/' + id);
      loadOrgs();
    } catch (error) {
      Alert.alert('Error', 'Could not verify');
    }
  }

  function renderItem({ item }) {
    const isVerified = item.verified;
    return (
      <Card>
        <View style={styles.cardHeader}>
          <Text style={styles.name}>{item.organizationName}</Text>
          <View style={[styles.statusBadge, { backgroundColor: isVerified ? '#ECFDF5' : '#FEF3C7', borderColor: isVerified ? '#D1FAE5' : '#FDE68A' }]}>
            <Text style={[styles.statusText, { color: isVerified ? '#10B981' : '#D97706' }]}>
              {isVerified ? 'VERIFIED' : 'PENDING'}
            </Text>
          </View>
        </View>
        <Text style={styles.email}>{item.user ? item.user.email : ''}</Text>
        
        {!isVerified ? (
          <View>
            <View style={styles.cardDivider} />
            <View style={styles.actionContainer}>
              <Button title="Verify Organization" color={colors.success} onPress={() => handleVerify(item._id)} />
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
          data={orgs}
          keyExtractor={(item) => item._id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          onRefresh={() => loadOrgs(true)}
          refreshing={refreshing}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.empty}>No organizations.</Text>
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
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  name: { fontSize: 18, fontWeight: '700', color: colors.text, letterSpacing: -0.2, flex: 1 },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  statusText: { fontSize: 10, fontWeight: '700' },
  cardDivider: {
    height: 1.2,
    backgroundColor: '#EEF2F6',
    marginVertical: 12,
  },
  email: { fontSize: 14, color: colors.textMuted },
  actionContainer: { marginTop: 4 },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', marginTop: 80 },
  empty: { textAlign: 'center', color: colors.textMuted, fontSize: 15 },
});
