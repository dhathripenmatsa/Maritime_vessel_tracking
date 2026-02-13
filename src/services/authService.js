import api from './api';

// login api call
export const login = async (data) => {
  const response = await api.post('/login/', data);
  return response.data;
};

// register api call
export const register = async (data) => {
  const response = await api.post('/register/', data);
  return response.data;
};

// save token
export const storeToken = (token) => {
  localStorage.setItem('token', token);
};

// get token
export const getToken = () => {
  return localStorage.getItem('token');
};

// remove token
export const removeToken = () => {
  localStorage.removeItem('token');
};

// save user
export const storeUser = (user) => {
  localStorage.setItem('user', JSON.stringify(user));
};

// get user
export const getUser = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

// check if logged in
export const isAuthenticated = () => {
  return !!localStorage.getItem('token');
};