import React, { useState, useEffect, useContext } from 'react';
import { View, Text, ScrollView, Image, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import api, { getImageUrl, getErrorMessage } from '../../api/client';
import { useTheme } from '../../context/ThemeContext';
import InputField from '../../components/InputField';
import Button from '../../components/Button';
import { pickImage, buildImageFormData } from '../../api/imageUpload';
import { AuthContext } from '../../context/AuthContext';
import LoadingView from '../../components/LoadingView';

export default function VolunteerProfileScreen({ navigation }) {
  const { logout } = useContext(AuthContext);
  const { theme } = useTheme();
  const [profile, setProfile] = useState(null);
  const [skills, setSkills] = useState('');
  const [availability, setAvailability] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    try {
      const res = await api.get('/volunteer/me');
      setProfile(res.data);
      setSkills(res.data.skills ? res.data.skills.join(', ') : '');
      setAvailability(res.data.availability || '');
    } catch (error) {
      Alert.alert('Error', 'Could not load profile');
    }
    setLoading(false);
  }

  async function handleSave() {
    setSaving(true);
    try {
      const skillsArray = skills.split(',').map(s => s.trim()).filter(Boolean);
      const res = await api.put('/volunteer/me', { skills: skillsArray, availability });
      setProfile(res.data);
      Alert.alert('Success', 'Profile updated');
      navigation.goBack();
    } catch (error) {
      const message = getErrorMessage(error, 'Could not save');
      Alert.alert('Error', message);
    }
    setSaving(false);
  }

  async function handleChangeImage() {
    const asset = await pickImage();
    if (!asset) return;
    setSaving(true);
    try {
      const formData = await buildImageFormData(asset, 'profileImage');
      const res = await api.put('/volunteer/me', formData);
      setProfile(res.data);
      Alert.alert('Success', 'Photo updated');
    } catch (error) {
      console.error('Upload Error:', error.response?.data || error.message);
      const msg = getErrorMessage(error, 'Could not upload photo');
      Alert.alert('Error', msg);
    }
    setSaving(false);
  }

  if (loading) {
    return <LoadingView />;
  }

  const themedStyles = styles(theme);

  return (
    <ScrollView style={themedStyles.container} contentContainerStyle={themedStyles.content} showsVerticalScrollIndicator={false}>
      <View style={themedStyles.headerCard}>
        <View style={themedStyles.imageWrap}>
          {profile && profile.profileImage ? (
            <Image
              source={{ uri: getImageUrl(profile.profileImage) }}
              style={themedStyles.image}
              resizeMode="cover"
            />
          ) : (
            <View style={themedStyles.placeholder}>
              <Text style={themedStyles.placeholderText}>No Photo</Text>
            </View>
          )}
          <TouchableOpacity style={themedStyles.editImageBtn} onPress={handleChangeImage} activeOpacity={0.8}>
            <Text style={themedStyles.editImageText}>Edit</Text>
          </TouchableOpacity>
        </View>

        <Text style={themedStyles.name}>{profile && profile.user ? profile.user.name : 'Volunteer'}</Text>
        <Text style={themedStyles.email}>{profile && profile.user ? profile.user.email : ''}</Text>
        
        <View style={themedStyles.badgeContainer}>
          <View style={themedStyles.badge}>
            <Text style={themedStyles.badgeText}>Total Hours: {profile ? profile.totalHours : 0}h</Text>
          </View>
        </View>
      </View>

      <View style={themedStyles.formSection}>
        <Text style={themedStyles.sectionTitle}>Professional Info</Text>
        <InputField 
          label="Skills (comma separated)" 
          value={skills} 
          onChangeText={setSkills} 
          placeholder="cooking, teaching, first aid" 
        />
        <InputField 
          label="Availability" 
          value={availability} 
          onChangeText={setAvailability} 
          placeholder="Weekends, evenings" 
        />
      </View>

      <View style={themedStyles.actionSection}>
        <Button 
          title={saving ? 'Saving...' : 'Save Profile'} 
          onPress={handleSave}
        />
        <Button 
          title="Settings" 
          onPress={() => navigation.navigate('Settings')}
          outline
        />
        <Button 
          title="Log Out" 
          onPress={logout}
          outline
          color={theme.danger}
        />
      </View>
    </ScrollView>
  );
}

const styles = (theme) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  content: { paddingBottom: 40 },
  headerCard: {
    backgroundColor: theme.card,
    padding: 30,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: 'center',
    borderBottomWidth: 1.2,
    borderBottomColor: theme.border,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.03,
    shadowRadius: 10,
    elevation: 3,
  },
  imageWrap: { position: 'relative', marginBottom: 16 },
  image: { width: 110, height: 110, borderRadius: 55, borderWidth: 3, borderColor: theme.primary },
  placeholder: { width: 110, height: 110, borderRadius: 55, backgroundColor: theme.card === '#FFFFFF' ? '#F1F5F9' : theme.primaryLight, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: theme.border },
  placeholderText: { color: theme.textMuted, fontSize: 13, fontWeight: '500' },
  editImageBtn: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: theme.primary,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  editImageText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  name: { fontSize: 24, fontWeight: '700', color: theme.primaryDark, textAlign: 'center', letterSpacing: -0.4 },
  email: { fontSize: 14, color: theme.textMuted, textAlign: 'center', marginTop: 4, letterSpacing: -0.1 },
  badgeContainer: { marginTop: 16 },
  badge: {
    backgroundColor: theme.primaryLight,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.border,
  },
  badgeText: { color: theme.primary, fontWeight: '600', fontSize: 13 },
  formSection: { paddingHorizontal: 24, paddingTop: 28 },
  sectionTitle: { fontSize: 15, fontWeight: '600', color: theme.primaryDark, marginBottom: 12, letterSpacing: -0.1 },
  actionSection: { paddingHorizontal: 24, paddingTop: 16, gap: 4 },
});
