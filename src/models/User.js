const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  fullName: {
    type: String,
    default: "",
    trim: true
  },
  avatarUrl: {
    type: String,
    default: "",
    trim: true
  },
  status: {
    type: Boolean,
    default: false
  },
  role: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Role',
    required: true
  },
  loginCount: {
    type: Number,
    default: 0,
    min: 0
  },
  isDelete: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true // Tự động tạo createdAt và updatedAt
});

// Indexes để tối ưu query
UserSchema.index({ username: 1 });
UserSchema.index({ email: 1 });
UserSchema.index({ isDelete: 1 });
UserSchema.index({ status: 1 });
UserSchema.index({ fullName: 'text', username: 'text' }); // Text index cho search

module.exports = mongoose.model('User', UserSchema);
