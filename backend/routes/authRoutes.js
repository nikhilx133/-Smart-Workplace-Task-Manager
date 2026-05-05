const express = require('express');
const passport = require('passport');
const { 
  register, 
  login, 
  getProfile, 
  forgotPassword, 
  resetPassword, 
  googleOAuthSuccess, 
  githubOAuthSuccess 
} = require('../controllers/authController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Register
router.post('/register', register);

// Login
router.post('/login', login);

// Forgot Password
router.post('/forgot-password', forgotPassword);

// Reset Password
router.post('/reset-password/:token', resetPassword);

// Get Profile (protected)
router.get('/profile', authMiddleware, getProfile);

// Google OAuth Routes
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

router.get('/google/callback', 
  passport.authenticate('google', { failureRedirect: '/login' }),
  googleOAuthSuccess
);

// GitHub OAuth Routes
router.get('/github', passport.authenticate('github', { scope: ['user:email'] }));

router.get('/github/callback',
  passport.authenticate('github', { failureRedirect: '/login' }),
  githubOAuthSuccess
);

module.exports = router;
