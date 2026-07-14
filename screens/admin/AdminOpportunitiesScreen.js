import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Alert, Platform } from 'react-native';
import api, { getErrorMessage } from '../../api/client';
import { colors } from '../../theme/colors';
import Card from '../../components/Card';
import Button from '../../components/Button';
import LoadingView from '../../components/LoadingView';

export default function AdminOpportunitiesScreen() {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadOpportunities();
  }, []);

  async function loadOpportunities(isRefresh = false) {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    try {
      const res = await api.get('/admin/opportunities');
      setOpportunities(res.data);
    } catch (error) {
      Alert.alert('Error', 'Could not load opportunities');
    }
    setLoading(false);
    setRefreshing(false);
  }

  function handleDelete(id) {
    const title = 'Delete Opportunity';
    const message = 'Are you sure you want to delete this opportunity? This action cannot be undone.';

    const performDelete = async () => {
      try {
        await api.delete('/admin/opportunities/' + id);
        loadOpportunities();
      } catch (error) {
        const errMessage = getErrorMessage(error, 'Could not delete');
        if (Platform.OS === 'web') {
          window.alert('Error: ' + errMessage);
        } else {
          Alert.alert('Error', errMessage);
        }
      }
    };

    if (Platform.OS === 'web') {
      const confirmed = window.confirm(title + '\n\n' + message);
      if (confirmed) {
        performDelete();
      }
    } else {
      Alert.alert(
        title,
        message,
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: performDelete
          }
        ]
      );
    }
  }

  function renderItem({ item }) {
    const isOpen = item.status === 'open';
    return (
      <Card>
        <View style={styles.cardHeader}>
          <Text style={styles.title}>{item.title}</Text>
          <View style={[styles.statusBadge, { backgroundColor: isOpen ? '#ECFDF5' : '#FEF2F2', borderColor: isOpen ? '#D1FAE5' : '#FEE2E2' }]}>
            <Text style={[styles.statusText, { color: isOpen ? '#10B981' : '#EF4444' }]}>
              {item.status.toUpperCase()}
            </Text>
          </View>
        </View>
        <Text style={styles.org}>{item.organization ? item.organization.organizationName : ''}</Text>
        
        <View style={styles.cardDivider} />
        <View style={styles.actionContainer}>
          <Button title="Delete Opportunity" outline color={colors.danger} onPress={() => handleDelete(item._id)} />
        </View>
      </Card>
    );
  }

  return (
    <View style={styles.container}>
      {loading ? (
        <LoadingView />
      ) : (
        <FlatList
          data={opportunities}
          keyExtractor={(item) => item._id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          onRefresh={() => loadOpportunities(true)}
          refreshing={refreshing}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.empty}>No opportunities.</Text>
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
  title: { fontSize: 18, fontWeight: '700', color: colors.text, letterSpacing: -0.2, flex: 1, marginRight: 8 },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  statusText: { fontSize: 10, fontWeight: '700' },
  org: { fontSize: 13, fontWeight: '600', color: colors.primary, marginTop: 2 },
  cardDivider: {
    height: 1.2,
    backgroundColor: '#EEF2F6',
    marginVertical: 12,
  },
  actionContainer: { marginTop: 4 },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', marginTop: 80 },
  empty: { textAlign: 'center', color: colors.textMuted, fontSize: 15 },
});
