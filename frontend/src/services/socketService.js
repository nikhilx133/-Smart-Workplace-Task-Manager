import { io } from 'socket.io-client';
import { taskCreated, taskUpdated, taskDeleted } from '../features/taskSlice';

let socket = null;

// Initialize socket connection
const initializeSocket = (dispatch, token) => {
  if (socket) {
    socket.disconnect();
  }

  socket = io(process.env.REACT_APP_BACKEND_URL || 'http://localhost:5000', {
    auth: {
      token: token
    }
  });

  socket.on('connect', () => {
    console.log('Connected to server');
  });

  socket.on('taskCreated', (data) => {
    dispatch(taskCreated(data));
  });

  socket.on('taskUpdated', (data) => {
    dispatch(taskUpdated(data));
  });

  socket.on('taskDeleted', (data) => {
    dispatch(taskDeleted(data));
  });

  socket.on('disconnect', () => {
    console.log('Disconnected from server');
  });

  return socket;
};

// Disconnect socket
const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

// Join user room
const joinUserRoom = (userId) => {
  if (socket) {
    socket.emit('joinUserRoom', userId);
  }
};

// Emit user activity
const emitUserActivity = (activity) => {
  if (socket) {
    socket.emit('userActivity', activity);
  }
};

const socketService = {
  initializeSocket,
  disconnectSocket,
  joinUserRoom,
  emitUserActivity,
};

export default socketService;
