const Task = require('../models/Task');
const User = require('../models/User');

// Create Task
const createTask = async (req, res) => {
  try {
    const { title, description, category, deadline, priority } = req.body;

    const task = await Task.create({
      title,
      description,
      category,
      deadline,
      priority: priority || 5,
      user: req.user.id
    });

    // Update user's daily activity count
    await User.findByIdAndUpdate(req.user.id, {
      $inc: { dailyActivityCount: 1 }
    });

    const populatedTask = await Task.findById(task._id).populate('user', 'username email');

    // Emit socket event for real-time update
    req.io.emit('taskCreated', populatedTask);

    res.status(201).json({
      success: true,
      task: populatedTask
    });
  } catch (error) {
    console.error('Create task error:', error);
    res.status(500).json({
      message: 'Server error creating task',
      error: error.message
    });
  }
};

// Get All Tasks for User
const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.findByPriority(req.user.id)
      .populate('user', 'username email');

    res.status(200).json({
      success: true,
      tasks
    });
  } catch (error) {
    console.error('Get tasks error:', error);
    res.status(500).json({
      message: 'Server error fetching tasks',
      error: error.message
    });
  }
};

// Get Single Task
const getTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate('user', 'username email');

    if (!task) {
      return res.status(404).json({
        message: 'Task not found'
      });
    }

    // Check if task belongs to user
    if (task.user._id.toString() !== req.user.id) {
      return res.status(403).json({
        message: 'Not authorized to access this task'
      });
    }

    res.status(200).json({
      success: true,
      task
    });
  } catch (error) {
    console.error('Get task error:', error);
    res.status(500).json({
      message: 'Server error fetching task',
      error: error.message
    });
  }
};

// Update Task
const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: 'Task not found'
      });
    }

    // Check if task belongs to user
    if (task.user.toString() !== req.user.id) {
      return res.status(403).json({
        message: 'Not authorized to update this task'
      });
    }

    const oldStatus = task.status;
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('user', 'username email');

    // Update user's total tasks completed if task was just completed
    if (oldStatus !== 'Completed' && updatedTask.status === 'Completed') {
      await User.findByIdAndUpdate(req.user.id, {
        $inc: { totalTasksCompleted: 1 }
      });
    }

    // Emit socket event for real-time update
    req.io.emit('taskUpdated', updatedTask);

    res.status(200).json({
      success: true,
      task: updatedTask
    });
  } catch (error) {
    console.error('Update task error:', error);
    res.status(500).json({
      message: 'Server error updating task',
      error: error.message
    });
  }
};

// Delete Task
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: 'Task not found'
      });
    }

    // Check if task belongs to user
    if (task.user.toString() !== req.user.id) {
      return res.status(403).json({
        message: 'Not authorized to delete this task'
      });
    }

    await Task.findByIdAndDelete(req.params.id);

    // Emit socket event for real-time update
    req.io.emit('taskDeleted', { taskId: req.params.id });

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    console.error('Delete task error:', error);
    res.status(500).json({
      message: 'Server error deleting task',
      error: error.message
    });
  }
};

// Get Overdue Tasks
const getOverdueTasks = async (req, res) => {
  try {
    const tasks = await Task.findOverdue(req.user.id)
      .populate('user', 'username email');

    res.status(200).json({
      success: true,
      tasks
    });
  } catch (error) {
    console.error('Get overdue tasks error:', error);
    res.status(500).json({
      message: 'Server error fetching overdue tasks',
      error: error.message
    });
  }
};

// Get Productivity Insights
const getProductivityInsights = async (req, res) => {
  try {
    const userId = req.user.id;
    
    // Get today's start and end
    const today = new Date();
    const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const endOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);

    // Total tasks
    const totalTasks = await Task.countDocuments({ user: userId });
    
    // Completed tasks
    const completedTasks = await Task.countDocuments({ 
      user: userId, 
      status: 'Completed' 
    });
    
    // Pending tasks
    const pendingTasks = await Task.countDocuments({ 
      user: userId, 
      status: 'Pending' 
    });
    
    // In Progress tasks
    const inProgressTasks = await Task.countDocuments({ 
      user: userId, 
      status: 'In Progress' 
    });

    // Tasks completed today
    const tasksCompletedToday = await Task.countDocuments({
      user: userId,
      status: 'Completed',
      completedAt: {
        $gte: startOfDay,
        $lt: endOfDay
      }
    });

    // Category-wise distribution
    const categoryStats = await Task.aggregate([
      { $match: { user: userId } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ]);

    // Most active category
    const mostActiveCategory = categoryStats.length > 0 ? categoryStats[0]._id : 'None';

    // User stats
    const user = await User.findById(userId);

    res.status(200).json({
      success: true,
      insights: {
        totalTasks,
        completedTasks,
        pendingTasks,
        inProgressTasks,
        tasksCompletedToday,
        mostActiveCategory,
        categoryStats,
        dailyActivityCount: user.dailyActivityCount,
        totalTasksCompleted: user.totalTasksCompleted,
        productivityMessage: `You completed ${tasksCompletedToday} tasks today`,
        activityMessage: `Most active category: ${mostActiveCategory}`
      }
    });
  } catch (error) {
    console.error('Get productivity insights error:', error);
    res.status(500).json({
      message: 'Server error fetching insights',
      error: error.message
    });
  }
};

module.exports = {
  createTask,
  getAllTasks,
  getTask,
  updateTask,
  deleteTask,
  getOverdueTasks,
  getProductivityInsights
};
