import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, Alert, Platform } from 'react-native';
import api, { getErrorMessage } from '../../api/client';
import { colors } from '../../theme/colors';
import Card from '../../components/Card';
import Button from '../../components/Button';
import LoadingView from '../../components/LoadingView';

export default function AdminUsersScreen() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  async function loadUsers(isRefresh = false) {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    try {
      const res = await api.get('/admin/users');
      setUsers(res.data);
    } catch (error) {
      Alert.alert('Error', 'Could not load users');
    }
    setLoading(false);
    setRefreshing(false);
  }

  function handleDelete(id) {
    const title = 'Remove User';
    const message = 'Are you sure you want to remove this user? This action cannot be undone.';

    const performDelete = async () => {
      try {
        await api.delete('/admin/users/' + id);
        loadUsers();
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
            text: 'Remove',
            style: 'destructive',
            onPress: performDelete
          }
        ]
      );
    }
  }

  function getRoleTheme(role) {
    if (role === 'admin') {
      return { bg: '#F1F5F9', text: '#334155', border: '#E2E8F0' };
    }
    if (role === 'organization') {
      return { bg: '#E0F2FE', text: '#0369A1', border: '#BAE6FD' };
    }
    return { bg: '#EEF2F6', text: '#6366F1', border: '#EEF2F6' };
  }

  function renderItem({ item }) {
    const roleTheme = getRoleTheme(item.role);
    return (
      <Card>
        <View style={styles.cardHeader}>
          <Text style={styles.name}>{item.name}</Text>
          <View style={[styles.roleBadge, { backgroundColor: roleTheme.bg, borderColor: roleTheme.border }]}>
            <Text style={[styles.roleText, { color: roleTheme.text }]}>
              {item.role.toUpperCase()}
            </Text>
          </View>
        </View>
        <Text style={styles.email}>{item.email}</Text>
        
        {item.role !== 'admin' ? (
          <View>
            <View style={styles.cardDivider} />
            <View style={styles.actionContainer}>
              <Button title="Remove User" outline color={colors.danger} onPress={() => handleDelete(item._id)} />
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
          data={users}
          keyExtractor={(item) => item._id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          onRefresh={() => loadUsers(true)}
          refreshing={refreshing}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.empty}>No users.</Text>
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
  roleBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  roleText: { fontSize: 10, fontWeight: '700' },
  email: { fontSize: 14, color: colors.textMuted },
  cardDivider: {
    height: 1.2,
    backgroundColor: '#EEF2F6',
    marginVertical: 12,
  },
  actionContainer: { marginTop: 4 },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', marginTop: 80 },
  empty: { textAlign: 'center', color: colors.textMuted, fontSize: 15 },
});
