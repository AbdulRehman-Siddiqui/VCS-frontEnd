import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, Alert } from 'react-native';
import api from '../../api/client';
import { colors } from '../../theme/colors';
import Card from '../../components/Card';
import InputField from '../../components/InputField';
import Button from '../../components/Button';

export default function SearchVolunteersScreen() {
  const [skill, setSkill] = useState('');
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  async function handleSearch() {
    if (!skill) {
      Alert.alert('Error', 'Enter a skill to search');
      return;
    }
    try {
      const res = await api.get('/organization/volunteers/search', { params: { skill } });
      setResults(res.data);
      setSearched(true);
    } catch (error) {
      Alert.alert('Error', 'Search failed');
    }
  }

  function renderItem({ item }) {
    return (
      <Card>
        <Text style={styles.name}>{item.user ? item.user.name : 'Volunteer'}</Text>
        <Text style={styles.email}>{item.user ? item.user.email : ''}</Text>
        
        <Text style={styles.skillsLabel}>Skills</Text>
        <View style={styles.skillRow}>
          {(item.skills || []).map((s, index) => (
            <View key={index} style={styles.skillBadge}>
              <Text style={styles.skillText}>{s}</Text>
            </View>
          ))}
        </View>
        
        {item.availability ? (
          <View style={styles.availBadge}>
            <Text style={styles.availText}>Available: {item.availability}</Text>
          </View>
        ) : null}
      </Card>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchBox}>
        <InputField label="Find volunteers with specific skills" value={skill} onChangeText={setSkill} placeholder="e.g. cooking, teaching, first aid" />
        <Button title="Search Volunteers" onPress={handleSearch} />
      </View>
      <FlatList
        data={results}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          searched ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.empty}>No volunteers found for that skill.</Text>
            </View>
          ) : null
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  searchBox: {
    paddingHorizontal: 24,
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1.2,
    borderBottomColor: colors.border,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.02,
    shadowRadius: 6,
    elevation: 2,
  },
  list: { padding: 16 },
  name: { fontSize: 18, fontWeight: '700', color: colors.text, letterSpacing: -0.2 },
  email: { fontSize: 14, color: colors.textMuted, marginTop: 2, marginBottom: 12 },
  skillsLabel: { fontSize: 12, fontWeight: '600', color: colors.textMuted, marginBottom: 6 },
  skillRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 10 },
  skillBadge: {
    backgroundColor: '#EEF2F6',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    marginRight: 6,
    marginBottom: 6,
  },
  skillText: { color: colors.primary, fontSize: 12, fontWeight: '600' },
  availBadge: {
    backgroundColor: '#EEF8FC',
    borderColor: '#E0F2FE',
    borderWidth: 1,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 4,
  },
  availText: { color: '#0369A1', fontSize: 12, fontWeight: '600' },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', marginTop: 60 },
  empty: { textAlign: 'center', color: colors.textMuted, fontSize: 15 },
});
