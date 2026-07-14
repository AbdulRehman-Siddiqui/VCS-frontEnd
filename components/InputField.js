import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export default function InputField({ label, value, onChangeText, placeholder, secureTextEntry, keyboardType, multiline }) {
  const [isSecure, setIsSecure] = useState(secureTextEntry);
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      {label ? <Text style={[styles.label, { color: theme.textMuted }]}>{label}</Text> : null}
      <View style={styles.inputWrapper}>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.card === '#FFFFFF' ? '#F8FAFC' : theme.primaryLight,
              borderColor: theme.border,
              color: theme.text
            },
            multiline ? styles.multiline : null,
            secureTextEntry ? styles.passwordInput : null
          ]}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.textMuted}
          secureTextEntry={isSecure}
          keyboardType={keyboardType}
          autoCapitalize="none"
          multiline={multiline}
        />
        {secureTextEntry ? (
          <TouchableOpacity
            style={styles.toggleButton}
            onPress={() => setIsSecure(!isSecure)}
            activeOpacity={0.7}
          >
            <Text style={[styles.toggleText, { color: theme.primary }]}>{isSecure ? 'Show' : 'Hide'}</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  label: {
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 6,
    marginLeft: 2,
    letterSpacing: -0.1,
  },
  inputWrapper: {
    position: 'relative',
    justifyContent: 'center',
  },
  input: {
    borderWidth: 1.2,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    width: '100%',
  },
  passwordInput: {
    paddingRight: 64,
  },
  multiline: {
    height: 110,
    textAlignVertical: 'top',
  },
  toggleButton: {
    position: 'absolute',
    right: 16,
    paddingVertical: 10,
    paddingHorizontal: 8,
    zIndex: 10,
  },
  toggleText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
