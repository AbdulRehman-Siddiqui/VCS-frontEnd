import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';

export default function Button({ title, onPress, color, outline }) {
  const { theme } = useTheme();

  if (outline) {
    return (
      <TouchableOpacity
        style={[
          styles.button,
          styles.outlineButton,
          { borderColor: color || theme.primary },
        ]}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <Text style={[styles.text, styles.outlineText, { color: color || theme.primary }]}>
          {title}
        </Text>
      </TouchableOpacity>
    );
  }

  // Primary button uses Purple-Indigo gradient
  const startColor = color || theme.primary;
  const endColor = color ? color : theme.accent;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={[styles.shadow, { shadowColor: theme.primary }]}>
      <LinearGradient
        colors={[startColor, endColor]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradientButton}
      >
        <Text style={styles.text}>{title}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
  },
  gradientButton: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    marginVertical: 8,
  },
  shadow: {
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
    marginVertical: 8,
  },
  text: {
    color: 'white',
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: -0.1,
  },
  outlineText: {
    fontWeight: '600',
  },
});
