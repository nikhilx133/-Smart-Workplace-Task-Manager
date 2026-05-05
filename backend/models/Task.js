const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Task title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Task description is required'],
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: ['Work', 'Personal', 'Study', 'Health', 'Other'],
    default: 'Work'
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Completed'],
    default: 'Pending'
  },
  priority: {
    type: Number,
    min: 1,
    max: 10,
    default: 5
  },
  priorityScore: {
    type: Number,
    default: 0
  },
  deadline: {
    type: Date,
    required: [true, 'Deadline is required']
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  completedAt: {
    type: Date
  }
}, {
  timestamps: true
});

// Calculate priority score before saving
taskSchema.pre('save', function(next) {
  this.priorityScore = this.calculatePriorityScore();
  this.updatedAt = Date.now();
  
  if (this.status === 'Completed' && !this.completedAt) {
    this.completedAt = Date.now();
  }
  
  next();
});

// Method to calculate priority score
taskSchema.methods.calculatePriorityScore = function() {
  let score = this.priority || 5;
  
  // Increase score based on deadline proximity
  const now = new Date();
  const deadline = new Date(this.deadline);
  const hoursUntilDeadline = (deadline - now) / (1000 * 60 * 60);
  
  if (hoursUntilDeadline < 24) {
    score += 5; // Due within 24 hours
  } else if (hoursUntilDeadline < 72) {
    score += 3; // Due within 3 days
  } else if (hoursUntilDeadline < 168) {
    score += 1; // Due within a week
  }
  
  // Decrease score if task is completed
  if (this.status === 'Completed') {
    score = 0;
  }
  
  // Increase score if task is in progress
  if (this.status === 'In Progress') {
    score += 2;
  }
  
  return Math.min(score, 10); // Cap at 10
};

// Static method to get tasks sorted by priority
taskSchema.statics.findByPriority = function(userId) {
  return this.find({ user: userId })
    .sort({ priorityScore: -1, createdAt: -1 });
};

// Static method to get overdue tasks
taskSchema.statics.findOverdue = function(userId) {
  return this.find({
    user: userId,
    deadline: { $lt: new Date() },
    status: { $ne: 'Completed' }
  });
};

module.exports = mongoose.model('Task', taskSchema);
