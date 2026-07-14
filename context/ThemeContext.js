import React, { createContext, useState, useEffect, useContext } from 'react';
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';

export const ThemeContext = createContext();

export const lightTheme = {
  primary: '#5E44B7',
  primaryDark: '#3B2A80',
  primaryLight: '#EEECFB',
  background: '#F7F7FD',
  card: '#FFFFFF',
  text: '#1E1B4B',
  textMuted: '#6B7280',
  border: '#E2E8F0',
  success: '#10B981',
  successBg: '#ECFDF5',
  danger: '#EF4444',
  dangerBg: '#FEF2F2',
  warning: '#F59E0B',
  warningBg: '#FEF3C7',
  accent: '#8B5CF6',
  accentSecondary: '#EC4899',
};

export const darkTheme = {
  primary: '#8B5CF6',
  primaryDark: '#F3F4F6',
  primaryLight: '#2E2A47',
  background: '#0F0E17',
  card: '#1C1A24',
  text: '#F3F4F6',
  textMuted: '#9CA3AF',
  border: '#2E2A47',
  success: '#34D399',
  successBg: '#064E3B',
  danger: '#F87171',
  dangerBg: '#7F1D1D',
  warning: '#FBBF24',
  warningBg: '#78350F',
  accent: '#A78BFA',
  accentSecondary: '#F472B6',
};

export function ThemeProvider({ children }) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStoredTheme();
  }, []);

  async function loadStoredTheme() {
    try {
      let storedMode;
      if (Platform.OS === 'web') {
        storedMode = localStorage.getItem('theme_mode');
      } else {
        storedMode = await SecureStore.getItemAsync('theme_mode');
      }
      if (storedMode === 'dark') {
        setIsDarkMode(true);
      } else {
        setIsDarkMode(false);
      }
    } catch (error) {
      console.log('Error loading theme:', error);
    } finally {
      setLoading(false);
    }
  }

  async function toggleTheme() {
    const nextMode = !isDarkMode;
    setIsDarkMode(nextMode);
    try {
      const val = nextMode ? 'dark' : 'light';
      if (Platform.OS === 'web') {
        localStorage.setItem('theme_mode', val);
      } else {
        await SecureStore.setItemAsync('theme_mode', val);
      }
    } catch (error) {
      console.log('Error saving theme:', error);
    }
  }

  const theme = isDarkMode ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, isDarkMode, toggleTheme, loading }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
