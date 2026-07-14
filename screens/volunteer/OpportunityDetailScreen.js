import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, Alert } from 'react-native';
import api, { getImageUrl, getErrorMessage } from '../../api/client';
import { colors } from '../../theme/colors';
import Button from '../../components/Button';
import LoadingView from '../../components/LoadingView';

export default function OpportunityDetailScreen({ route, navigation }) {
  const { id } = route.params;
  const [opportunity, setOpportunity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    loadDetail();
  }, []);

  async function loadDetail() {
    try {
      const res = await api.get('/volunteer/opportunities/' + id);
      setOpportunity(res.data);
    } catch (error) {
      Alert.alert('Error', 'Could not load details');
    }
    setLoading(false);
  }

  async function handleApply() {
    setApplying(true);
    try {
      await api.post('/volunteer/apply/' + id);
      Alert.alert('Success', 'You have applied successfully!');
      navigation.navigate('MyApplications');
    } catch (error) {
      const message = getErrorMessage(error, 'Could not apply');
      Alert.alert('Error', message);
    }
    setApplying(false);
  }

  if (loading) {
    return <LoadingView />;
  }

  if (!opportunity) {
    return <Text style={styles.empty}>Not found.</Text>;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      {opportunity.bannerImage ? (
        <Image source={{ uri: getImageUrl(opportunity.bannerImage) }} style={styles.bannerImage} />
      ) : null}

      <View style={styles.header}>
        <Text style={styles.title}>{opportunity.title}</Text>
        <Text style={styles.org}>{opportunity.organization ? opportunity.organization.organizationName : ''}</Text>
      </View>

      <View style={styles.infoGrid}>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Event Date</Text>
          <Text style={styles.infoValue}>{new Date(opportunity.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</Text>
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Volunteers Limit</Text>
          <Text style={styles.infoValue}>{opportunity.maxVolunteers} spots</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>About the Event</Text>
        <Text style={styles.description}>{opportunity.description}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionLabel}>Required Skills</Text>
        <View style={styles.skillRow}>
          {(opportunity.requiredSkills || []).map((skill, index) => (
            <View key={index} style={styles.skillBadge}>
              <Text style={styles.skillText}>{skill}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <Button title={applying ? 'Submitting Application...' : 'Apply Now'} onPress={handleApply} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: 24, paddingBottom: 40 },
  bannerImage: {
    width: '100%',
    height: 180,
    borderRadius: 16,
    marginBottom: 20,
    resizeMode: 'cover',
  },
  header: { marginBottom: 28 },
  title: { fontSize: 26, fontWeight: '700', color: colors.text, letterSpacing: -0.5, lineHeight: 32 },
  org: { fontSize: 15, fontWeight: '600', color: colors.primary, marginTop: 6 },
  infoGrid: { flexDirection: 'row', gap: 12, marginBottom: 28 },
  infoCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  infoLabel: { fontSize: 12, fontWeight: '500', color: colors.textMuted, marginBottom: 4, letterSpacing: -0.1 },
  infoValue: { fontSize: 15, fontWeight: '600', color: colors.text },
  section: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 20,
  },
  sectionLabel: { fontSize: 15, fontWeight: '600', color: colors.primaryDark, marginBottom: 10, letterSpacing: -0.1 },
  description: { fontSize: 14, color: colors.textMuted, lineHeight: 22 },
  skillRow: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 4 },
  skillBadge: {
    backgroundColor: '#EEF2F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  skillText: { color: colors.primary, fontSize: 13, fontWeight: '600' },
  buttonContainer: { marginTop: 12 },
  empty: { textAlign: 'center', color: colors.textMuted, marginTop: 40, fontSize: 15 },
});
