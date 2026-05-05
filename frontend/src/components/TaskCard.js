import React from 'react';
import { format } from 'date-fns';

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const getPriorityColor = (score) => {
    if (score >= 8) return 'priority-high';
    if (score >= 6) return 'priority-medium';
    if (score >= 4) return 'priority-low';
    return 'priority-low';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'badge-success';
      case 'In Progress':
        return 'badge-info';
      default:
        return 'badge-gray';
    }
  };

  const isOverdue = new Date(task.deadline) < new Date() && task.status !== 'Completed';

  return (
    <div className={`task-card p-4 sm:p-6 ${
      isOverdue ? 'task-card-overdue' : ''
    } animate-fade-in`}>
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start mb-3 sm:mb-4 gap-2 sm:gap-0">
        <h3 className="text-base sm:text-lg font-semibold text-gray-900 flex-1 mr-0 sm:mr-2">
          {task.title}
        </h3>
        <div className="flex space-x-2 flex-shrink-0">
          <span className={`inline-flex items-center px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs font-semibold ${getPriorityColor(task.priorityScore)}`}>
            P{task.priorityScore}
          </span>
          <span className={`inline-flex items-center px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-xs font-semibold ${getStatusColor(task.status)}`}>
            {task.status}
          </span>
        </div>
      </div>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-3 sm:mb-4 line-clamp-2">
        {task.description}
      </p>

      {/* Meta Information */}
      <div className="space-y-1 sm:space-y-2 mb-3 sm:mb-4">
        <div className="flex items-center text-xs sm:text-sm text-gray-500">
          <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
          </svg>
          {task.category}
        </div>
        
        <div className={`flex items-center text-xs sm:text-sm ${isOverdue ? 'text-red-600 font-medium' : 'text-gray-500'}`}>
          <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V7m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <span className="text-xs sm:text-sm">{format(new Date(task.deadline), 'MMM dd, yyyy')}</span>
          {isOverdue && <span className="text-xs sm:text-sm font-bold"> (Overdue)</span>}
        </div>

        <div className="flex items-center text-xs sm:text-sm text-gray-500">
          <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1 sm:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Created: <span className="text-xs sm:text-sm">{format(new Date(task.createdAt), 'MMM dd, yyyy')}</span>
        </div>
      </div>

      {/* Status Change */}
      <div className="mb-3 sm:mb-4">
        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
          Status:
        </label>
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          className="w-full px-2 sm:px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* Actions */}
      <div className="flex space-x-2 sm:space-x-3">
        <button
          onClick={() => onEdit(task)}
          className="btn-secondary flex-1 flex items-center justify-center text-xs sm:text-sm py-2 sm:py-2.5"
        >
          <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          <span className="hidden sm:inline">Edit</span>
          <span className="sm:hidden">✏️</span>
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="btn-danger flex-1 flex items-center justify-center text-xs sm:text-sm py-2 sm:py-2.5"
        >
          <svg className="w-3 h-3 sm:w-4 sm:h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
          <span className="hidden sm:inline">Delete</span>
          <span className="sm:hidden">🗑️</span>
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
