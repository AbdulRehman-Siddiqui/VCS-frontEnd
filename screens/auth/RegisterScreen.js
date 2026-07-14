import React, { useState, useContext, useEffect, useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert, useWindowDimensions, Animated, Platform } from 'react-native';
import { AuthContext } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { getErrorMessage } from '../../api/client';
import InputField from '../../components/InputField';
import Button from '../../components/Button';
import { LinearGradient } from 'expo-linear-gradient';

export default function RegisterScreen({ navigation, route }) {
  const { register } = useContext(AuthContext);
  const { theme } = useTheme();
  const { width } = useWindowDimensions();

  const startRole = route.params && route.params.role ? route.params.role : 'volunteer';
  const [role, setRole] = useState(startRole === 'admin' ? 'volunteer' : startRole);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const isLargeScreen = width >= 768;
  const roles = ['volunteer', 'organization'];

  // Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  async function handleRegister() {
    if (!name || !email || !password) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }
    setLoading(true);
    try {
      await register(role, name, email, password);
    } catch (error) {
      const message = getErrorMessage(error, 'Registration failed. Check your connection.');
      Alert.alert('Registration Failed', message);
    }
    setLoading(false);
  }

  const themedStyles = styles(theme);

  // Sign Up card content
  const renderForm = () => (
    <View style={themedStyles.card}>
      <Text style={themedStyles.cardHeading}>Create Account</Text>
      
      <View style={themedStyles.segmentedContainer}>
        {roles.map((r) => (
          <TouchableOpacity
            key={r}
            style={[
              themedStyles.segmentButton,
              role === r ? themedStyles.segmentButtonActive : null
            ]}
            onPress={() => setRole(r)}
          >
            <Text style={[
              themedStyles.segmentText,
              role === r ? themedStyles.segmentTextActive : null
            ]}>
              {r === 'organization' ? 'Organization' : 'Volunteer'}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <InputField 
        label={role === 'organization' ? 'Organization Name' : 'Full Name'} 
        value={name} 
        onChangeText={setName} 
        placeholder={role === 'organization' ? 'Enter org name' : 'Enter your name'} 
      />

      <InputField 
        label="Email Address" 
        value={email} 
        onChangeText={setEmail} 
        placeholder="you@example.com" 
        keyboardType="email-address" 
      />
      
      <InputField 
        label="Password" 
        value={password} 
        onChangeText={setPassword} 
        placeholder="Choose a strong password" 
        secureTextEntry 
      />

      <View style={{ marginTop: 16 }}>
        <Button title={loading ? 'Creating Account...' : 'Sign Up'} onPress={handleRegister} />
      </View>

      <TouchableOpacity onPress={() => navigation.goBack()} style={themedStyles.linkWrapper}>
        <Text style={themedStyles.linkPrefix}>Already have an account? </Text>
        <Text style={themedStyles.link}>Login</Text>
      </TouchableOpacity>
    </View>
  );

  if (isLargeScreen) {
    return (
      <View style={themedStyles.desktopContainer}>
        {/* Left marketing panel */}
        <View style={themedStyles.leftPanel}>
          <LinearGradient
            colors={[theme.background, theme.primaryLight]}
            style={StyleSheet.absoluteFillObject}
          />
          <View style={themedStyles.leftContent}>
            <View style={themedStyles.logoGroup}>
              <Text style={themedStyles.spacedLogo}>V C S</Text>
              <Text style={themedStyles.spacedLogoSub}>Volunteer Collaboration System</Text>
            </View>

            <View style={themedStyles.marketingTextGroup}>
              <Text style={themedStyles.marketingTitle}>Collaborate.</Text>
              <Text style={themedStyles.marketingTitle}>Contribute.</Text>
              <Text style={[themedStyles.marketingTitle, { color: theme.primary }]}>Create Impact.</Text>
              <View style={themedStyles.accentLine} />
              <Text style={themedStyles.marketingDesc}>
                Join hands with volunteer networks and organizations around the globe to launch and scale impactful events.
              </Text>
            </View>

            {/* Circular icon buttons */}
            <View style={themedStyles.badgeGrid}>
              <View style={themedStyles.badgeItem}>
                <View style={themedStyles.circleIcon}>
                  <Text style={themedStyles.circleIconText}>👥</Text>
                </View>
                <Text style={themedStyles.badgeLabel}>Volunteer</Text>
              </View>
              <View style={themedStyles.badgeItem}>
                <View style={themedStyles.circleIcon}>
                  <Text style={themedStyles.circleIconText}>🏢</Text>
                </View>
                <Text style={themedStyles.badgeLabel}>Organization</Text>
              </View>
              <View style={themedStyles.badgeItem}>
                <View style={themedStyles.circleIcon}>
                  <Text style={themedStyles.circleIconText}>🛡️</Text>
                </View>
                <Text style={themedStyles.badgeLabel}>Admin</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Right form panel */}
        <View style={themedStyles.rightPanel}>
          <View style={themedStyles.decorCircle1} />
          <View style={themedStyles.decorCircle2} />
          
          <Animated.View 
            style={[
              themedStyles.formWrapper,
              { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
            ]}
          >
            <ScrollView 
              contentContainerStyle={{ padding: 32 }}
              showsVerticalScrollIndicator={false}
            >
              {renderForm()}
            </ScrollView>
          </Animated.View>
        </View>
      </View>
    );
  }

  // Mobile layout
  return (
    <View style={themedStyles.mobileContainer}>
      <View style={themedStyles.decorCircle1} />
      <View style={themedStyles.decorCircle2} />
      <ScrollView 
        contentContainerStyle={themedStyles.mobileScrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={[themedStyles.logoGroup, { alignItems: 'center', marginBottom: 28 }]}>
          <Text style={themedStyles.spacedLogo}>V C S</Text>
          <Text style={themedStyles.spacedLogoSub}>Volunteer Collaboration System</Text>
        </View>
        
        <Animated.View 
          style={[
            themedStyles.mobileCardWrapper,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
          ]}
        >
          {renderForm()}
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = (theme) => StyleSheet.create({
  // Desktop Layout
  desktopContainer: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: theme.background,
  },
  leftPanel: {
    flex: 1.1,
    justifyContent: 'center',
    paddingHorizontal: '6%',
    borderRightWidth: 1,
    borderColor: theme.border,
    position: 'relative',
  },
  leftContent: {
    maxWidth: 520,
    alignSelf: 'center',
  },
  logoGroup: {
    marginBottom: 44,
  },
  spacedLogo: {
    fontSize: 54,
    fontWeight: '900',
    color: theme.primary,
    letterSpacing: 8,
  },
  spacedLogoSub: {
    fontSize: 13,
    fontWeight: '700',
    color: theme.primaryDark,
    marginTop: 6,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  marketingTextGroup: {
    marginBottom: 48,
  },
  marketingTitle: {
    fontSize: 44,
    fontWeight: '800',
    color: theme.primaryDark,
    lineHeight: 52,
    letterSpacing: -1,
  },
  accentLine: {
    width: 44,
    height: 4,
    backgroundColor: theme.primary,
    borderRadius: 2,
    marginVertical: 18,
  },
  marketingDesc: {
    fontSize: 16,
    color: theme.textMuted,
    lineHeight: 24,
    marginTop: 8,
  },
  badgeGrid: {
    flexDirection: 'row',
    gap: 32,
    marginTop: 10,
  },
  badgeItem: {
    alignItems: 'center',
  },
  circleIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: theme.card === '#FFFFFF' ? '#EEECFB' : theme.primaryLight,
    borderWidth: 1.5,
    borderColor: theme.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: theme.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  circleIconText: {
    fontSize: 26,
  },
  badgeLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: theme.textMuted,
    marginTop: 8,
  },
  rightPanel: {
    flex: 1,
    backgroundColor: theme.card === '#FFFFFF' ? '#EEECFB' : '#13111C',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
    padding: 24,
  },
  decorCircle1: {
    position: 'absolute',
    bottom: -120,
    left: -120,
    width: 360,
    height: 360,
    borderRadius: 180,
    backgroundColor: theme.primaryLight,
    opacity: 0.4,
  },
  decorCircle2: {
    position: 'absolute',
    top: -80,
    right: -80,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: theme.primary,
    opacity: 0.15,
  },
  formWrapper: {
    width: '100%',
    maxWidth: 440,
    borderRadius: 24,
    backgroundColor: theme.card,
    borderWidth: 1,
    borderColor: theme.border,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
    elevation: 8,
    overflow: 'hidden',
  },

  // Mobile Layout
  mobileContainer: {
    flex: 1,
    backgroundColor: theme.background,
    position: 'relative',
    overflow: 'hidden',
  },
  mobileScrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    paddingTop: Platform.OS === 'web' ? 40 : 60,
  },
  mobileCardWrapper: {
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
  },

  // Card Content
  card: {
    width: '100%',
  },
  cardHeading: {
    fontSize: 26,
    fontWeight: '800',
    color: theme.primaryDark,
    marginBottom: 24,
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  segmentedContainer: {
    flexDirection: 'row',
    backgroundColor: theme.card === '#FFFFFF' ? '#EEF2F6' : theme.primaryLight,
    borderRadius: 14,
    padding: 4,
    marginBottom: 20,
  },
  segmentButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  segmentButtonActive: {
    backgroundColor: theme.card,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  segmentText: { 
    color: theme.textMuted, 
    fontSize: 13, 
    fontWeight: '600',
  },
  segmentTextActive: { 
    color: theme.primary, 
    fontWeight: '700',
  },
  linkWrapper: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 20,
  },
  linkPrefix: {
    color: theme.textMuted,
    fontSize: 14,
  },
  link: {
    color: theme.primary,
    fontWeight: '700',
    fontSize: 14,
  },
});
