const socketHandler = (io) => {
  io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    // Join user to their personal room for targeted updates
    socket.on('joinUserRoom', (userId) => {
      socket.join(userId);
      console.log(`User ${userId} joined their room`);
    });

    // Handle task creation
    socket.on('taskCreated', (data) => {
      socket.broadcast.emit('taskCreated', data);
    });

    // Handle task updates
    socket.on('taskUpdated', (data) => {
      socket.broadcast.emit('taskUpdated', data);
    });

    // Handle task deletion
    socket.on('taskDeleted', (data) => {
      socket.broadcast.emit('taskDeleted', data);
    });

    // Handle user activity updates
    socket.on('userActivity', (data) => {
      socket.broadcast.emit('userActivity', data);
    });

    // Handle disconnect
    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });
  });
};

module.exports = socketHandler;
