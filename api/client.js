import axios from 'axios';
import { API_URL } from '../config';

const baseURL = process.env.EXPO_PUBLIC_API_URL 
  ? `${process.env.EXPO_PUBLIC_API_URL}/api` 
  : `${API_URL}/api`;

const api = axios.create({
  baseURL,
  timeout: 60000, // 60 seconds to allow Render to wake up from cold start
});

export function setAuthToken(token) {
  if (token) {
    api.defaults.headers.common['Authorization'] = 'Bearer ' + token;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
}

export function getImageUrl(path) {
  if (!path) return null;
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  const sanitizedPath = path.startsWith('/') ? path.substring(1) : path;
  return `${API_URL}/${sanitizedPath}`;
}

export function getErrorMessage(error, defaultMessage = 'An unexpected error occurred') {
  if (error.response && error.response.data && error.response.data.message) {
    return error.response.data.message;
  }
  return error.message || defaultMessage;
}

export default api;
