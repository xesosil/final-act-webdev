import axios from 'axios';

const base = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000/api',
});

// Add token to requests if available
base.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const getUsers = () => base.get('/users');
export const getUser = (id) => base.get(`/users/${id}`);
export const createUser = (payload) => base.post('/users', payload);
export const updateUser = (id, payload) => base.put(`/users/${id}`, payload);
export const deleteUser = (id) => base.delete(`/users/${id}`);

