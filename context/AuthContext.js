import React, { createContext, useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import api, { setAuthToken } from '../api/client';
import { Platform } from 'react-native';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStoredAuth();
  }, []);

  async function loadStoredAuth() {
    try {
      let storedToken, storedUser;
      if (Platform.OS === 'web') {
        storedToken = localStorage.getItem('token');
        storedUser = localStorage.getItem('user');
      } else {
        storedToken = await SecureStore.getItemAsync('token');
        storedUser = await SecureStore.getItemAsync('user');
      }
      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
        setAuthToken(storedToken);
      }
    } catch (error) {
      console.log(error);
    }
    setLoading(false);
  }

  async function saveAuthData(token, user) {
    setToken(token);
    setUser(user);
    setAuthToken(token);
    const userStr = JSON.stringify(user);
    if (Platform.OS === 'web') {
      localStorage.setItem('token', token);
      localStorage.setItem('user', userStr);
    } else {
      await SecureStore.setItemAsync('token', token);
      await SecureStore.setItemAsync('user', userStr);
    }
  }

  async function login(role, email, password) {
    try {
      const res = await api.post(`/${role}/login`, { email, password });
      const data = res.data;
      await saveAuthData(data.token, { _id: data._id, name: data.name, email: data.email, role: data.role });
    } catch (error) {
      console.error("Login Error:", error.response?.data || error.message);
      throw error; // Rethrow so the UI can show an alert
    }
  }

  async function register(role, name, email, password) {
    try {
      const res = await api.post(`/${role}/register`, { name, email, password });
      const data = res.data;
      await saveAuthData(data.token, { _id: data._id, name: data.name, email: data.email, role: data.role });
    } catch (error) {
      console.error("Registration Error:", error.response?.data || error.message);
      throw error;
    }
  }

  async function logout() {
    setToken(null);
    setUser(null);
    setAuthToken(null);
    if (Platform.OS === 'web') {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    } else {
      await SecureStore.deleteItemAsync('token');
      await SecureStore.deleteItemAsync('user');
    }
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
