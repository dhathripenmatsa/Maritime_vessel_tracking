// import api from './api';

// // login api call
// export const login = async (data) => {
//   const response = await api.post('/login/', data);
//   return response.data;
// };

// // register api call
// export const register = async (data) => {
//   const response = await api.post('/register/', data);
//   return response.data;
// };

// // save token
// export const storeToken = (token) => {
//   localStorage.setItem('token', token);
// };

// // get token
// export const getToken = () => {
//   return localStorage.getItem('token');
// };

// // remove token
// export const removeToken = () => {
//   localStorage.removeItem('token');
// };

// // save user
// export const storeUser = (user) => {
//   localStorage.setItem('user', JSON.stringify(user));
// };

// // get user
// export const getUser = () => {
//   const user = localStorage.getItem('user');
//   return user ? JSON.parse(user) : null;
// };

// // check if logged in
// export const isAuthenticated = () => {
//   return !!localStorage.getItem('token');
// };
// Register user
// Register user
// Register user
export const register = (data) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const existingUser = users.find(
    (user) => user.username === data.username
  );

  if (existingUser) {
    return { success: false, message: "User already exists" };
  }

  users.push(data);
  localStorage.setItem("users", JSON.stringify(users));

  return { success: true };
};

// Login user
export const login = (data) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(
    (u) =>
      u.username === data.username &&
      u.password === data.password
  );

  if (user) {
    localStorage.setItem("currentUser", JSON.stringify(user));
    return { success: true };
  }

  return { success: false, message: "Invalid credentials" };
};

// Get current user
export const getUser = () => {
  return JSON.parse(localStorage.getItem("currentUser"));
};

// Logout
export const logout = () => {
  localStorage.removeItem("currentUser");
};

// Check login
export const isAuthenticated = () => {
  return !!localStorage.getItem("currentUser");
};

