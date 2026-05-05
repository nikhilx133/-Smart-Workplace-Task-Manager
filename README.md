# Smart Task Manager

A real-time productivity management system built with MERN stack and Redux.

## Features

### Module 1: Authentication & Core Task System
- JWT-based authentication (Register/Login)
- Task CRUD operations
- Protected routes

### Module 2: Smart Task Prioritization Engine
- Dynamic priority scoring system (1-10)
- Tasks sorted by priority
- Priority updates based on deadline proximity

### Module 3: Real-Time Task Updates
- Socket.io integration for real-time updates
- Automatic updates when tasks are created/updated/deleted
- No page refresh required
- Updates reflect within 1 second

### Module 4: Productivity Insights & Activity Tracking
- Daily activity tracking
- Category-wise task distribution
- Productivity metrics and insights
- Real-time dashboard updates

## Technology Stack

- **Frontend**: React.js, Redux Toolkit, Tailwind CSS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **Real-time**: Socket.io
- **Authentication**: JWT

## Project Structure

```
smart-task-manager/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── socket/
│   │   └── socket.js
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   └── store.js
│   │   ├── features/
│   │   │   ├── authSlice.js
│   │   │   └── taskSlice.js
│   │   ├── services/
│   │   │   ├── authService.js
│   │   │   ├── taskService.js
│   │   │   └── socketService.js
│   │   ├── pages/
│   │   │   ├── Login.js
│   │   │   └── Dashboard.js
│   │   ├── components/
│   │   │   ├── TaskCard.js
│   │   │   ├── TaskForm.js
│   │   │   └── ProductivityInsights.js
│   │   └── App.js
│   └── package.json
└── README.md
```

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```env
MONGODB_URI=mongodb://localhost:27017/smart-task-manager
JWT_SECRET=your-super-secret-jwt-key
FRONTEND_URL=http://localhost:3000
PORT=5000
```

4. Start the backend server:
```bash
npm run dev
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the frontend:
```bash
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Tasks
- `GET /api/tasks` - Get all user tasks
- `POST /api/tasks` - Create new task
- `GET /api/tasks/:id` - Get single task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `GET /api/tasks/overdue` - Get overdue tasks
- `GET /api/tasks/insights` - Get productivity insights

## Real-time Events

- `taskCreated` - Emitted when a new task is created
- `taskUpdated` - Emitted when a task is updated
- `taskDeleted` - Emitted when a task is deleted

## Deployment

### Backend (Render)
1. Connect your GitHub repository to Render
2. Set environment variables in Render dashboard
3. Deploy automatically on push to main branch

### Frontend (Netlify/Vercel)
1. Connect your GitHub repository
2. Set build command: `cd frontend && npm run build`
3. Set publish directory: `frontend/build`
4. Add environment variable for backend URL

## Live Demo

🚀 **Live URL**: [Your deployed application URL]

## Features Demonstration

1. **Authentication**: Secure JWT-based login/registration system
2. **Task Management**: Full CRUD operations with priority scoring
3. **Real-time Updates**: Instant updates across all connected clients
4. **Productivity Dashboard**: Comprehensive insights and analytics
5. **Responsive Design**: Works seamlessly on desktop and mobile

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.
