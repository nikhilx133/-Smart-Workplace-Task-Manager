const express = require('express');
const {
  createTask,
  getAllTasks,
  getTask,
  updateTask,
  deleteTask,
  getOverdueTasks,
  getProductivityInsights
} = require('../controllers/taskController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// All routes are protected
router.use(authMiddleware);

// Create Task
router.post('/', createTask);

// Get All Tasks
router.get('/', getAllTasks);

// Get Overdue Tasks
router.get('/overdue', getOverdueTasks);

// Get Productivity Insights
router.get('/insights', getProductivityInsights);

// Get Single Task
router.get('/:id', getTask);

// Update Task
router.put('/:id', updateTask);

// Delete Task
router.delete('/:id', deleteTask);

module.exports = router;
