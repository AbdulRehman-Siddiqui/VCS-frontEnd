import React, { useState, useEffect, useContext } from 'react';
import { View, Text, ScrollView, Image, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import api, { getImageUrl } from '../../api/client';
import { colors } from '../../theme/colors';
import InputField from '../../components/InputField';
import Button from '../../components/Button';
import { pickImage, buildImageFormData } from '../../api/imageUpload';
import { AuthContext } from '../../context/AuthContext';
import LoadingView from '../../components/LoadingView';

export default function OrgProfileScreen({ navigation }) {
  const { logout } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [organizationName, setOrganizationName] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    try {
      const res = await api.get('/organization/me');
      setProfile(res.data);
      setOrganizationName(res.data.organizationName || '');
      setDescription(res.data.description || '');
    } catch (error) {
      Alert.alert('Error', 'Could not load profile');
    }
    setLoading(false);
  }

  async function handleSave() {
    setSaving(true);
    try {
      const res = await api.put('/organization/me', { organizationName, description });
      setProfile(res.data);
      Alert.alert('Success', 'Profile updated');
      navigation.goBack();
    } catch (error) {
      Alert.alert('Error', 'Could not save');
    }
    setSaving(false);
  }

  async function handleChangeLogo() {
    const asset = await pickImage();
    if (!asset) return;
    setSaving(true);
    try {
      const formData = await buildImageFormData(asset, 'logo', { organizationName, description });
      const res = await api.put('/organization/me', formData);
      setProfile(res.data);
      Alert.alert('Success', 'Logo updated');
    } catch (error) {
      Alert.alert('Error', 'Could not upload logo');
    }
    setSaving(false);
  }

  if (loading) {
    return <LoadingView />;
  }

  const isVerified = profile?.verified;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.headerCard}>
        <View style={styles.imageWrap}>
          {profile && profile.logo ? (
            <Image source={{ uri: getImageUrl(profile.logo) }} style={styles.image} resizeMode="cover" />
          ) : (
            <View style={styles.placeholder}>
              <Text style={styles.placeholderText}>No Logo</Text>
            </View>
          )}
          <TouchableOpacity style={styles.editImageBtn} onPress={handleChangeLogo} activeOpacity={0.8}>
            <Text style={styles.editImageText}>Edit</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.name}>{organizationName || 'Organization'}</Text>
        <Text style={styles.email}>{profile && profile.user ? profile.user.email : ''}</Text>
        
        <View style={styles.badgeContainer}>
          <View style={[styles.badge, { backgroundColor: isVerified ? '#E8F5E9' : '#FEF3C7', borderColor: isVerified ? '#C8E6C9' : '#FDE68A' }]}>
            <Text style={[styles.badgeText, { color: isVerified ? '#2E7D32' : '#D97706' }]}>
              {isVerified ? '✓ Verified' : 'Pending Verification'}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.formSection}>
        <Text style={styles.sectionTitle}>Organization Details</Text>
        <InputField label="Organization Name" value={organizationName} onChangeText={setOrganizationName} placeholder="Org name" />
        <InputField label="Description" value={description} onChangeText={setDescription} placeholder="About your organization" multiline />
      </View>

      <View style={styles.actionSection}>
        <Button title={saving ? 'Saving...' : 'Save Profile'} onPress={handleSave} />
        <Button title="Log Out" onPress={logout} outline color={colors.danger} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingBottom: 40 },
  headerCard: {
    backgroundColor: '#FFFFFF',
    padding: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
    borderBottomWidth: 1.2,
    borderBottomColor: colors.border,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 3,
  },
  imageWrap: { position: 'relative', marginBottom: 16 },
  image: { width: 110, height: 110, borderRadius: 20, borderWidth: 1, borderColor: '#E2E8F0' },
  placeholder: { width: 110, height: 110, borderRadius: 20, backgroundColor: '#F1F5F9', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  placeholderText: { color: colors.textMuted, fontSize: 13, fontWeight: '500' },
  editImageBtn: {
    position: 'absolute',
    bottom: -6,
    right: -6,
    backgroundColor: colors.primary,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  editImageText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  name: { fontSize: 24, fontWeight: '700', color: colors.primaryDark, textAlign: 'center', letterSpacing: -0.4 },
  email: { fontSize: 14, color: colors.textMuted, textAlign: 'center', marginTop: 4, letterSpacing: -0.1 },
  badgeContainer: { marginTop: 16 },
  badge: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  badgeText: { fontWeight: '600', fontSize: 13 },
  formSection: { paddingHorizontal: 24, paddingTop: 28 },
  sectionTitle: { fontSize: 15, fontWeight: '600', color: colors.primaryDark, marginBottom: 12, letterSpacing: -0.1 },
  actionSection: { paddingHorizontal: 24, paddingTop: 16, gap: 4 },
});
