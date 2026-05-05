const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: function() {
      return !this.googleId && !this.githubId;
    },
    unique: true,
    sparse: true,
    trim: true,
    minlength: [3, 'Username must be at least 3 characters']
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: function() {
      return !this.googleId && !this.githubId;
    },
    minlength: [6, 'Password must be at least 6 characters']
  },
  googleId: {
    type: String,
    unique: true,
    sparse: true
  },
  githubId: {
    type: String,
    unique: true,
    sparse: true
  },
  avatar: {
    type: String,
    default: null
  },
  authMethod: {
    type: String,
    enum: ['local', 'google', 'github'],
    default: 'local'
  },
  resetPasswordToken: String,
  resetPasswordExpires: Date,
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastLogin: {
    type: Date,
    default: Date.now
  },
  dailyActivityCount: {
    type: Number,
    default: 0
  },
  totalTasksCompleted: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Generate password reset token
userSchema.methods.getResetPasswordToken = function() {
  const crypto = require('crypto');
  const resetToken = crypto.randomBytes(20).toString('hex');
  
  this.resetPasswordToken = crypto
    .createHash('sha256')
    .update(resetToken)
    .digest('hex');
  
  this.resetPasswordExpires = Date.now() + 10 * 60 * 1000; // 10 minutes
  
  return resetToken;
};

// Find user by reset token
userSchema.statics.findByResetToken = function(resetToken) {
  const crypto = require('crypto');
  const hashedToken = crypto
    .createHash('sha256')
    .update(resetToken)
    .digest('hex');
  
  return this.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpires: { $gt: Date.now() }
  });
};

// Find or create OAuth user
userSchema.statics.findOrCreateOAuthUser = function(profile, provider) {
  return new Promise(async (resolve, reject) => {
    try {
      let user;
      
      if (provider === 'google') {
        user = await this.findOne({ googleId: profile.id });
        if (!user) {
          user = await this.findOne({ email: profile.emails[0].value });
          if (user) {
            user.googleId = profile.id;
            user.authMethod = 'google';
            user.avatar = profile.photos[0].value;
            await user.save();
          }
        }
      } else if (provider === 'github') {
        user = await this.findOne({ githubId: profile.id });
        if (!user) {
          user = await this.findOne({ email: profile.email });
          if (user) {
            user.githubId = profile.id;
            user.authMethod = 'github';
            user.avatar = profile.avatar_url;
            await user.save();
          }
        }
      }
      
      if (!user) {
        // Create new user
        const userData = {
          email: provider === 'google' ? profile.emails[0].value : profile.email,
          username: provider === 'google' ? profile.displayName : profile.username,
          authMethod: provider,
          avatar: provider === 'google' ? profile.photos[0].value : profile.avatar_url,
        };
        
        if (provider === 'google') {
          userData.googleId = profile.id;
        } else {
          userData.githubId = profile.id;
        }
        
        user = await this.create(userData);
      }
      
      resolve(user);
    } catch (error) {
      reject(error);
    }
  });
};

module.exports = mongoose.model('User', userSchema);
