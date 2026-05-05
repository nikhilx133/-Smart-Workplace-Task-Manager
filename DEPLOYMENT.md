# 🚀 Smart Task Manager - Deployment Guide

## Quick Deployment Instructions

### Step 1: Push to GitHub
```bash
# Already done - your code is committed and ready
git branch -M main
git remote add origin https://github.com/yourusername/smart-task-manager.git
git push -u origin main
```

### Step 2: Deploy Backend to Render (Free)
1. Go to [render.com](https://render.com)
2. Sign up with GitHub
3. Click "New" → "Web Service"
4. Connect your GitHub repository
5. **Settings:**
   - Name: `smart-task-manager-api`
   - Root Directory: `backend`
   - Runtime: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
6. **Environment Variables:**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smart-task-manager
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   FRONTEND_URL=https://your-app-name.netlify.app
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   GITHUB_CLIENT_ID=your-github-client-id
   GITHUB_CLIENT_SECRET=your-github-client-secret
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASS=your-app-password
   NODE_ENV=production
   ```

### Step 3: Deploy Frontend to Netlify (Free)
1. Go to [netlify.com](https://netlify.com)
2. Sign up and drag & drop the `frontend/build` folder
3. **Or for automatic deployment:**
   - Connect to GitHub
   - Build command: `cd frontend && npm run build`
   - Publish directory: `frontend/build`

### Step 4: Setup MongoDB Atlas (Free)
1. Go to [MongoDB Atlas](https://cloud.mongodb.com)
2. Create a free cluster
3. Network Access → Add IP: `0.0.0.0/0` (allows all access)
4. Database Access → Create user
5. Get connection string and update in Render

### Step 5: Setup OAuth (Optional)
**Google OAuth:**
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create new project → APIs & Services → Credentials
3. Create OAuth 2.0 Client ID
4. Add authorized redirect URI: `https://your-backend-url.onrender.com/api/auth/google/callback`

**GitHub OAuth:**
1. Go to GitHub → Settings → Developer settings → OAuth Apps
2. Create new OAuth App
3. Authorization callback URL: `https://your-backend-url.onrender.com/api/auth/github/callback`

## 🎯 Live URL After Deployment

Once deployed, your app will be available at:
- **Frontend**: `https://your-app-name.netlify.app`
- **Backend API**: `https://smart-task-manager-api.onrender.com`

## 📱 Features Available Live

✅ **Authentication**: Login, Register, Google OAuth, GitHub OAuth  
✅ **Task Management**: Create, Edit, Delete, Update Status  
✅ **Priority System**: Dynamic scoring (1-10)  
✅ **Real-time Updates**: Live task synchronization  
✅ **Productivity Dashboard**: Insights and analytics  
✅ **Password Reset**: Email-based password recovery  

## 🔧 Troubleshooting

**CORS Issues**: Add your frontend URL to backend CORS settings  
**OAuth Redirects**: Ensure callback URLs match exactly  
**MongoDB Connection**: Check IP whitelist and credentials  
**Environment Variables**: All secrets must be set in production  

## 🚀 One-Click Deployment Alternative

For instant deployment, you can also use:
- **Vercel** (for frontend)
- **Heroku** (for backend)
- **Railway** (for both frontend and backend)

The app is production-ready and will work immediately after following these steps!
