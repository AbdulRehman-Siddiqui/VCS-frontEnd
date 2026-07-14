import React, { useState, useEffect, useContext, useRef } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Image, Alert, Platform, Animated } from 'react-native';
import api, { getImageUrl } from '../../api/client';
import { AuthContext } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import Card from '../../components/Card';
import LoadingView from '../../components/LoadingView';

export default function OpportunityListScreen({ navigation }) {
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
      const res = await api.get('/volunteer/opportunities');
      setOpportunities(res.data);
    } catch (error) {
      Alert.alert('Error', 'Could not load opportunities');
    }
    setLoading(false);
    setRefreshing(false);
  }

  const themedStyles = styles(theme);

  function renderItem({ item }) {
    return (
      <TouchableOpacity onPress={() => navigation.navigate('OpportunityDetail', { id: item._id })} activeOpacity={0.8}>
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
              <Text style={themedStyles.title} numberOfLines={1}>{item.title}</Text>
              <Text style={themedStyles.org}>{item.organization ? item.organization.organizationName : ''}</Text>
              <Text style={themedStyles.desc} numberOfLines={2}>{item.description}</Text>
            </View>
          </View>

          <View style={themedStyles.cardDivider} />

          <View style={themedStyles.skillRow}>
            {(item.requiredSkills || []).map((skill, index) => (
              <View key={index} style={themedStyles.skillBadge}>
                <Text style={themedStyles.skillText}>{skill}</Text>
              </View>
            ))}
          </View>
        </Card>
      </TouchableOpacity>
    );
  }

  return (
    <View style={themedStyles.container}>
      <Animated.View style={[themedStyles.backgroundGlow, { opacity: pulseAnim }]} />
      <View style={themedStyles.topBar}>
        <Text style={themedStyles.titleHeader}>Explore</Text>
        <View style={themedStyles.headerActions}>
          <TouchableOpacity style={themedStyles.actionButton} onPress={() => navigation.navigate('MyApplications')}>
            <Text style={themedStyles.actionButtonText}>My Apps</Text>
          </TouchableOpacity>
          <TouchableOpacity style={themedStyles.actionButton} onPress={() => navigation.navigate('VolunteerProfile')}>
            <Text style={themedStyles.actionButtonText}>Profile</Text>
          </TouchableOpacity>
          <TouchableOpacity style={themedStyles.actionButton} onPress={() => navigation.navigate('Settings')}>
            <Text style={themedStyles.actionButtonText}>Settings</Text>
          </TouchableOpacity>
          <TouchableOpacity style={themedStyles.logoutButton} onPress={logout}>
            <Text style={themedStyles.logoutButtonText}>Exit</Text>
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
              <Text style={themedStyles.empty}>No open opportunities right now.</Text>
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
  title: { fontSize: 17, fontWeight: '700', color: theme.text, letterSpacing: -0.2 },
  org: { fontSize: 13, fontWeight: '600', color: theme.primary, marginTop: 1, marginBottom: 6 },
  desc: { fontSize: 13, color: theme.textMuted, lineHeight: 18, marginBottom: 0 },
  cardDivider: {
    height: 1.2,
    backgroundColor: theme.border,
    marginVertical: 12,
  },
  skillRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 },
  skillBadge: {
    backgroundColor: theme.card === '#FFFFFF' ? '#EEF2F6' : theme.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    marginRight: 6,
    marginBottom: 6,
  },
  skillText: {
    color: theme.primary,
    fontSize: 12,
    fontWeight: '600',
  },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', marginTop: 80 },
  empty: { textAlign: 'center', color: theme.textMuted, fontSize: 15 },
});
