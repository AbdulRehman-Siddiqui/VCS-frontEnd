import React, { useState } from 'react';
import { View, Text, ScrollView, Image, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import api, { getImageUrl, getErrorMessage } from '../../api/client';
import { colors } from '../../theme/colors';
import InputField from '../../components/InputField';
import Button from '../../components/Button';
import { pickImage, buildImageFormData } from '../../api/imageUpload';
import DatePicker from '../../components/DatePicker';

export default function CreateOpportunityScreen({ route, navigation }) {
  const existing = route.params && route.params.opportunity ? route.params.opportunity : null;
  const isEdit = existing !== null;

  const [title, setTitle] = useState(existing ? existing.title : '');
  const [description, setDescription] = useState(existing ? existing.description : '');
  const [requiredSkills, setRequiredSkills] = useState(existing && existing.requiredSkills ? existing.requiredSkills.join(', ') : '');
  const [date, setDate] = useState(existing ? existing.date.substring(0, 10) : '');
  const [maxVolunteers, setMaxVolunteers] = useState(existing ? String(existing.maxVolunteers) : '20');
  const [banner, setBanner] = useState(null);
  const [saving, setSaving] = useState(false);

  async function handlePickBanner() {
    const asset = await pickImage();
    if (asset) setBanner(asset);
  }

  async function handleSave() {
    if (!title || !description || !date) {
      Alert.alert('Error', 'Please fill title, description and date');
      return;
    }
    setSaving(true);
    try {
      // Clean comma-separated string before sending to API
      const cleanSkills = requiredSkills.split(',').map(s => s.trim()).filter(Boolean).join(',');

      if (banner) {
        const formData = await buildImageFormData(banner, 'bannerImage', {
          title, description, requiredSkills: cleanSkills, date, maxVolunteers,
        });
        if (isEdit) {
          await api.put('/organization/opportunities/' + existing._id, formData);
        } else {
          await api.post('/organization/opportunities', formData);
        }
      } else {
        const body = { title, description, requiredSkills: cleanSkills, date, maxVolunteers };
        if (isEdit) {
          await api.put('/organization/opportunities/' + existing._id, body);
        } else {
          await api.post('/organization/opportunities', body);
        }
      }
      Alert.alert('Success', isEdit ? 'Opportunity updated' : 'Opportunity created');
      navigation.goBack();
    } catch (error) {
      console.error('Opportunity Save Error:', error);
      const message = getErrorMessage(error, 'Could not save');
      Alert.alert('Error', message);
    }
    setSaving(false);
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.heading}>{isEdit ? 'Edit Opportunity' : 'Create Opportunity'}</Text>
      <Text style={styles.subheading}>Publish a new event to request volunteers</Text>

      <View style={styles.formContainer}>
        <InputField label="Opportunity Title" value={title} onChangeText={setTitle} placeholder="e.g. Beach Cleanup Drive" />
        <InputField label="Description" value={description} onChangeText={setDescription} placeholder="What will volunteers do?" multiline />
        <InputField label="Required Skills (comma separated)" value={requiredSkills} onChangeText={setRequiredSkills} placeholder="e.g. teamwork, lifting, teaching" />

        <View style={styles.gridRow}>
          <View style={{ flex: 1.2 }}>
            <DatePicker label="Date" value={date} onDateChange={setDate} placeholder="Select Date" />
          </View>
          <View style={{ flex: 0.8 }}>
            <InputField label="Max Spots" value={maxVolunteers} onChangeText={setMaxVolunteers} placeholder="20" keyboardType="numeric" />
          </View>
        </View>

        <Text style={styles.bannerLabel}>Cover Image</Text>
        <TouchableOpacity style={styles.uploadArea} onPress={handlePickBanner} activeOpacity={0.8}>
          {banner ? (
            <Image source={{ uri: banner.uri }} style={styles.preview} />
          ) : existing && existing.bannerImage ? (
            <Image source={{ uri: getImageUrl(existing.bannerImage) }} style={styles.preview} />
          ) : (
            <View style={styles.uploadPlaceholder}>
              <Text style={styles.uploadPlaceholderText}>+ Select Banner Image</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.buttonContainer}>
        <Button title={saving ? 'Saving...' : 'Publish Event'} onPress={handleSave} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingHorizontal: 24, paddingVertical: 32 },
  heading: { fontSize: 28, fontWeight: '700', color: colors.primaryDark, letterSpacing: -0.5 },
  subheading: { fontSize: 15, color: colors.textMuted, marginTop: 4, marginBottom: 24, letterSpacing: -0.1 },
  formContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 8,
    elevation: 1.5,
  },
  gridRow: { flexDirection: 'row', gap: 12 },
  bannerLabel: { fontSize: 13, fontWeight: '500', color: colors.textMuted, marginTop: 10, marginBottom: 8, marginLeft: 2 },
  uploadArea: {
    width: '100%',
    height: 160,
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 4,
    marginBottom: 8,
  },
  preview: { width: '100%', height: '100%', resizeMode: 'cover' },
  uploadPlaceholder: {
    width: '100%',
    height: '100%',
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.border,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  uploadPlaceholderText: { color: colors.primary, fontSize: 14, fontWeight: '600' },
  buttonContainer: { marginTop: 8 },
});
