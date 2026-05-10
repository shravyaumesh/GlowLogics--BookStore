import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Points directly to your backend
});

// This "interceptor" acts like a shipping clerk. 
// Every time you send a request, it checks if you have a token in LocalStorage.
// If you do, it automatically tapes the token to the request headers!
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;