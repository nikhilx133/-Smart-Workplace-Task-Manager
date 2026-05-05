import axios from 'axios';

const API_URL = '/api/auth';

// Register user
const register = async (userData) => {
  const response = await axios.post(`${API_URL}/register`, userData);
  return response.data;
};

// Login user
const login = async (userData) => {
  const response = await axios.post(`${API_URL}/login`, userData);
  return response.data;
};

// Get user profile
const getProfile = async () => {
  const response = await axios.get(`${API_URL}/profile`);
  return response.data;
};

// Logout user
const logout = () => {
  localStorage.removeItem('user');
  localStorage.removeItem('token');
};

// Forgot password
const forgotPassword = async (email) => {
  const response = await axios.post(`${API_URL}/forgot-password`, { email });
  return response.data;
};

// Reset password
const resetPassword = async (token, password) => {
  const response = await axios.post(`${API_URL}/reset-password/${token}`, { password });
  return response.data;
};

// Google OAuth
const googleOAuth = () => {
  window.location.href = `${API_URL}/google`;
};

// GitHub OAuth
const githubOAuth = () => {
  window.location.href = `${API_URL}/github`;
};

const authService = {
  register,
  login,
  getProfile,
  logout,
  forgotPassword,
  resetPassword,
  googleOAuth,
  githubOAuth,
};

export default authService;
