const mongoose = require('mongoose');

const RoleSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  description: {
    type: String,
    default: "",
    trim: true
  },
  isDelete: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true // Tự động tạo createdAt và updatedAt
});

// Index để tối ưu query
RoleSchema.index({ name: 1 });
RoleSchema.index({ isDelete: 1 });

module.exports = mongoose.model('Role', RoleSchema);
