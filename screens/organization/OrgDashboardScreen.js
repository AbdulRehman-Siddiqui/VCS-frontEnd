import React, { useState, useEffect, useContext, useRef } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image, Alert, Platform, Animated } from 'react-native';
import api, { getImageUrl, getErrorMessage } from '../../api/client';
import { AuthContext } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import Card from '../../components/Card';
import LoadingView from '../../components/LoadingView';

export default function OrgDashboardScreen({ navigation }) {
  const { logout } = useContext(AuthContext);
  const { theme } = useTheme();
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const pulseAnim = useRef(new Animated.Value(0.06)).current;

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      loadOpportunities();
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

  async function loadOpportunities(isRefresh = false) {
    if (isRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    try {
      const res = await api.get('/organization/opportunities');
      setOpportunities(res.data);
    } catch (error) {
      Alert.alert('Error', 'Could not load opportunities');
    }
    setLoading(false);
    setRefreshing(false);
  }

  function handleDelete(id) {
    const title = 'Delete Event';
    const message = 'Are you sure you want to delete this event? This action cannot be undone.';

    const performDelete = async () => {
      try {
        await api.delete('/organization/opportunities/' + id);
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

  const themedStyles = styles(theme);

  function renderItem({ item }) {
    const isOpen = item.status === 'open';
    return (
      <Card>
        <View style={themedStyles.cardMainRow}>
          {item.bannerImage ? (
            <Image source={{ uri: getImageUrl(item.bannerImage) }} style={themedStyles.cardThumbnail} />
          ) : (
            <View style={themedStyles.cardThumbnailPlaceholder}>
              <Text style={themedStyles.thumbnailPlaceholderText}>No Image</Text>
            </View>
          )}
          <View style={themedStyles.cardTextContent}>
            <View style={themedStyles.cardHeader}>
              <Text style={themedStyles.title} numberOfLines={1}>{item.title}</Text>
              <View style={[themedStyles.statusBadge, { backgroundColor: isOpen ? theme.successBg : theme.dangerBg, borderColor: theme.border }]}>
                <Text style={[themedStyles.statusText, { color: isOpen ? theme.success : theme.danger }]}>
                  {item.status.toUpperCase()}
                </Text>
              </View>
            </View>
            <Text style={themedStyles.desc} numberOfLines={2}>{item.description}</Text>
          </View>
        </View>

        <View style={themedStyles.cardDivider} />

        <View style={themedStyles.row}>
          <TouchableOpacity style={themedStyles.smallButton} onPress={() => navigation.navigate('OrgApplications', { id: item._id, title: item.title })} activeOpacity={0.7}>
            <Text style={themedStyles.smallButtonText}>Applicants</Text>
          </TouchableOpacity>
          <TouchableOpacity style={themedStyles.smallButton} onPress={() => navigation.navigate('CreateOpportunity', { opportunity: item })} activeOpacity={0.7}>
            <Text style={themedStyles.smallButtonText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[themedStyles.smallButton, themedStyles.deleteButton]} onPress={() => handleDelete(item._id)} activeOpacity={0.7}>
            <Text style={themedStyles.deleteButtonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </Card>
    );
  }

  return (
    <View style={themedStyles.container}>
      <Animated.View style={[themedStyles.backgroundGlow, { opacity: pulseAnim }]} />
      <View style={themedStyles.topBar}>
        <Text style={themedStyles.titleHeader}>My Events</Text>
        <View style={themedStyles.headerActions}>
          <TouchableOpacity style={themedStyles.actionButton} onPress={() => navigation.navigate('CreateOpportunity', {})}>
            <Text style={themedStyles.actionButtonText}>+ New</Text>
          </TouchableOpacity>
          <TouchableOpacity style={themedStyles.actionButton} onPress={() => navigation.navigate('SearchVolunteers')}>
            <Text style={themedStyles.actionButtonText}>Find</Text>
          </TouchableOpacity>
          <TouchableOpacity style={themedStyles.actionButton} onPress={() => navigation.navigate('OrgProfile')}>
            <Text style={themedStyles.actionButtonText}>Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={themedStyles.actionButton} onPress={() => navigation.navigate('Settings')}>
            <Text style={themedStyles.actionButtonText}>Settings</Text>
          </TouchableOpacity>
          <TouchableOpacity style={themedStyles.logoutButton} onPress={logout}>
            <Text style={themedStyles.logoutButtonText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>

      {loading ? (
        <LoadingView />
      ) : (
        <FlatList
          data={opportunities}
          keyExtractor={(item) => item._id}
          renderItem={renderItem}
          contentContainerStyle={themedStyles.list}
          showsVerticalScrollIndicator={false}
          onRefresh={() => loadOpportunities(true)}
          refreshing={refreshing}
          ListEmptyComponent={
            <View style={themedStyles.emptyContainer}>
              <Text style={themedStyles.empty}>No opportunities yet. Tap + New to create one.</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = (theme) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background, position: 'relative' },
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
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: theme.card,
    borderBottomWidth: 1.2,
    borderBottomColor: theme.border,
    zIndex: 10,
  },
  titleHeader: {
    fontSize: 24,
    fontWeight: '700',
    color: theme.primaryDark,
    letterSpacing: -0.5,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: theme.card === '#FFFFFF' ? '#EEF2F6' : theme.primaryLight,
    marginLeft: 6,
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.text,
  },
  logoutButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: theme.card === '#FFFFFF' ? '#FEF2F2' : 'rgba(239, 68, 68, 0.1)',
    borderWidth: 1.2,
    borderColor: theme.card === '#FFFFFF' ? '#FEE2E2' : 'rgba(239, 68, 68, 0.2)',
    marginLeft: 6,
  },
  logoutButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#EF4444',
  },
  list: { padding: 16, zIndex: 5 },
  cardMainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    gap: 14,
  },
  cardThumbnail: {
    width: 80,
    height: 80,
    borderRadius: 12,
    resizeMode: 'cover',
    backgroundColor: theme.card === '#FFFFFF' ? '#F1F5F9' : theme.primaryLight,
  },
  cardThumbnailPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: theme.card === '#FFFFFF' ? '#F1F5F9' : theme.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: theme.border,
    borderStyle: 'dashed',
  },
  thumbnailPlaceholderText: {
    fontSize: 10,
    color: theme.textMuted,
    fontWeight: '600',
  },
  cardTextContent: {
    flex: 1,
    justifyContent: 'center',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
    gap: 8,
  },
  title: { fontSize: 17, fontWeight: '700', color: theme.text, letterSpacing: -0.2, flex: 1 },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    borderWidth: 1,
  },
  statusText: { fontSize: 10, fontWeight: '700' },
  desc: { fontSize: 13, color: theme.textMuted, lineHeight: 18 },
  cardDivider: {
    height: 1.2,
    backgroundColor: theme.border,
    marginVertical: 14,
  },
  row: { flexDirection: 'row', gap: 8 },
  smallButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: theme.card === '#FFFFFF' ? '#F1F5F9' : theme.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: theme.border,
  },
  smallButtonText: { fontSize: 13, fontWeight: '600', color: theme.text },
  deleteButton: {
    backgroundColor: theme.card === '#FFFFFF' ? '#FEF2F2' : 'rgba(239, 68, 68, 0.1)',
    borderColor: theme.card === '#FFFFFF' ? '#FEE2E2' : 'rgba(239, 68, 68, 0.2)',
  },
  deleteButtonText: { fontSize: 13, fontWeight: '600', color: '#EF4444' },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', marginTop: 80 },
  empty: { textAlign: 'center', color: theme.textMuted, fontSize: 15 },
});
