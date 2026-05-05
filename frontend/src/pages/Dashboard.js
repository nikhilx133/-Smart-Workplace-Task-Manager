import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout, getProfile } from '../features/authSlice';
import {
  getAllTasks,
  createTask,
  updateTask,
  deleteTask,
  getProductivityInsights,
  reset as taskReset,
} from '../features/taskSlice';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import ProductivityInsights from '../components/ProductivityInsights';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);
  const {
    tasks,
    insights,
    isLoading: taskLoading,
    isError: taskError,
    message: taskMessage,
  } = useSelector((state) => state.tasks);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    dispatch(getAllTasks());
    dispatch(getProductivityInsights());
  }, [dispatch, navigate, user]);

  useEffect(() => {
    if (taskError) {
      toast.error(taskMessage);
      dispatch(taskReset());
    }
  }, [taskError, taskMessage, dispatch]);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const handleCreateTask = (taskData) => {
    dispatch(createTask(taskData));
    setShowTaskForm(false);
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  const handleUpdateTask = (taskData) => {
    dispatch(updateTask({ taskId: editingTask._id, taskData }));
    setShowTaskForm(false);
    setEditingTask(null);
  };

  const handleDeleteTask = (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      dispatch(deleteTask(taskId));
    }
  };

  const handleStatusChange = (taskId, newStatus) => {
    dispatch(updateTask({ taskId, taskData: { status: newStatus } }));
  };

  const filteredTasks = tasks.filter((task) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'pending') return task.status === 'Pending';
    if (activeTab === 'in-progress') return task.status === 'In Progress';
    if (activeTab === 'completed') return task.status === 'Completed';
    return true;
  });

  const highPriorityTasks = tasks.filter((task) => task.priorityScore >= 8);
  const overdueTasks = tasks.filter(
    (task) => new Date(task.deadline) < new Date() && task.status !== 'Completed'
  );

  if (taskLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="spinner"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="glass shadow-lg sticky top-0 z-40">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center py-4 sm:py-6 gap-4 sm:gap-0">
            <div className="text-center sm:text-left">
              <h1 className="text-xl sm:text-3xl font-bold text-gray-900 flex items-center justify-center sm:justify-start">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center mr-2 sm:mr-3">
                  <svg className="w-4 h-4 sm:w-6 sm:h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </div>
                <span className="hidden sm:inline">Smart Task Manager</span>
                <span className="sm:hidden text-lg">Tasks</span>
              </h1>
              <p className="text-gray-600 mt-1 text-sm sm:text-base">Welcome, <span className="font-semibold text-blue-600">{user?.username}</span>!</p>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-4 w-full sm:w-auto">
              <button
                onClick={() => setShowTaskForm(true)}
                className="btn-primary flex items-center text-sm sm:text-base w-full sm:w-auto"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span className="hidden sm:inline">New Task</span>
                <span className="sm:hidden">Add</span>
              </button>
              <button
                onClick={handleLogout}
                className="btn-danger flex items-center text-sm sm:text-base w-full sm:w-auto"
              >
                <svg className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span className="hidden sm:inline">Logout</span>
                <span className="sm:hidden">Exit</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Productivity Insights */}
        {insights && <ProductivityInsights insights={insights} />}

        {/* Alerts */}
        {(highPriorityTasks.length > 0 || overdueTasks.length > 0) && (
          <div className="mb-4 sm:mb-6 space-y-2 sm:space-y-3">
            {highPriorityTasks.length > 0 && (
              <div className="alert-error animate-fade-in">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-xs sm:text-sm text-red-800 font-medium">
                      <span className="font-bold">{highPriorityTasks.length}</span> high priority task(s) need attention
                    </p>
                  </div>
                </div>
              </div>
            )}
            {overdueTasks.length > 0 && (
              <div className="alert-warning animate-fade-in">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 102 0V6z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-xs sm:text-sm text-yellow-800 font-medium">
                      <span className="font-bold">{overdueTasks.length}</span> task(s) overdue
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Task Tabs */}
        <div className="mb-4 sm:mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-2 sm:space-x-8 overflow-x-auto">
              {['all', 'pending', 'in-progress', 'completed'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-2 sm:py-3 px-2 sm:px-1 font-medium text-xs sm:text-sm transition-all duration-200 whitespace-nowrap ${
                    activeTab === tab
                      ? 'tab-active'
                      : 'tab-inactive'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1).replace('-', ' ')}
                  <span className="ml-1 sm:ml-2 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 py-0.5 sm:py-1 px-2 sm:px-3 rounded-full text-xs font-semibold">
                    {filteredTasks.filter((task) => {
                      if (tab === 'all') return true;
                      if (tab === 'pending') return task.status === 'Pending';
                      if (tab === 'in-progress') return task.status === 'In Progress';
                      if (tab === 'completed') return task.status === 'Completed';
                      return true;
                    }).length}
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tasks Grid */}
        {filteredTasks.length === 0 ? (
          <div className="text-center py-8 sm:py-12 px-4 glass rounded-2xl max-w-sm sm:max-w-md mx-auto animate-fade-in">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <svg className="h-8 w-8 sm:h-10 sm:w-10 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">No tasks yet</h3>
            <p className="text-gray-600 text-sm sm:text-base mb-6 sm:mb-8">Start organizing your day by creating your first task!</p>
            <div>
              <button
                onClick={() => setShowTaskForm(true)}
                className="btn-primary inline-flex items-center w-full sm:w-auto"
              >
                <svg className="mr-2 h-4 w-4 sm:h-5 sm:w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0V-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                </svg>
                <span className="text-sm sm:text-base">Create Your First Task</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:gap-6">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}
      </main>

      {/* Task Form Modal */}
      {showTaskForm && (
        <TaskForm
          task={editingTask}
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
          onCancel={() => {
            setShowTaskForm(false);
            setEditingTask(null);
          }}
        />
      )}
    </div>
  );
};

export default Dashboard;
