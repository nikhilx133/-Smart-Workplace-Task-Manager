import axios from 'axios';

// Set auth token in headers
const setAuthToken = (token) => {
  if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete axios.defaults.headers.common['Authorization'];
  }
};

// Get token from localStorage and set it
const token = localStorage.getItem('token');
if (token) {
  setAuthToken(token);
}

const API_URL = '/api/tasks';

// Create task
const createTask = async (taskData) => {
  const response = await axios.post(API_URL, taskData);
  return response.data;
};

// Get all tasks
const getAllTasks = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// Get single task
const getTask = async (taskId) => {
  const response = await axios.get(`${API_URL}/${taskId}`);
  return response.data;
};

// Update task
const updateTask = async (taskId, taskData) => {
  const response = await axios.put(`${API_URL}/${taskId}`, taskData);
  return response.data;
};

// Delete task
const deleteTask = async (taskId) => {
  const response = await axios.delete(`${API_URL}/${taskId}`);
  return response.data;
};

// Get overdue tasks
const getOverdueTasks = async () => {
  const response = await axios.get(`${API_URL}/overdue`);
  return response.data;
};

// Get productivity insights
const getProductivityInsights = async () => {
  const response = await axios.get(`${API_URL}/insights`);
  return response.data;
};

const taskService = {
  createTask,
  getAllTasks,
  getTask,
  updateTask,
  deleteTask,
  getOverdueTasks,
  getProductivityInsights,
  setAuthToken,
};

export default taskService;
