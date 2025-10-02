const User = require('../models/User');
const bcrypt = require('bcrypt');

class UserService {
  // Create - Tạo user mới
  async createUser(userData) {
    try {
      // Hash password trước khi lưu
      const saltRounds = 10;
      userData.password = await bcrypt.hash(userData.password, saltRounds);
      
      const user = new User(userData);
      return await user.save();
    } catch (error) {
      if (error.code === 11000) {
        if (error.keyPattern.username) {
          throw new Error('Username already exists');
        }
        if (error.keyPattern.email) {
          throw new Error('Email already exists');
        }
      }
      throw error;
    }
  }

  // Read - Lấy tất cả users với search (không bao gồm đã xóa mềm)
  async getAllUsers(searchParams = {}) {
    const query = { isDelete: false };
    
    // Tìm kiếm theo username hoặc fullName (chứa)
    if (searchParams.username) {
      query.username = { $regex: searchParams.username, $options: 'i' };
    }
    
    if (searchParams.fullName) {
      query.fullName = { $regex: searchParams.fullName, $options: 'i' };
    }
    
    // Tìm kiếm kết hợp username và fullName
    if (searchParams.search) {
      query.$or = [
        { username: { $regex: searchParams.search, $options: 'i' } },
        { fullName: { $regex: searchParams.search, $options: 'i' } }
      ];
    }
    
    return await User.find(query)
      .populate('role', 'name description')
      .select('-password') // Không trả về password
      .sort({ createdAt: -1 });
  }

  // Read - Lấy user theo ID
  async getUserById(id) {
    return await User.findOne({ _id: id, isDelete: false })
      .populate('role', 'name description')
      .select('-password');
  }

  // Read - Lấy user theo username
  async getUserByUsername(username) {
    return await User.findOne({ username, isDelete: false })
      .populate('role', 'name description')
      .select('-password');
  }

  // Read - Lấy user theo email (dùng cho login)
  async getUserByEmail(email) {
    return await User.findOne({ email, isDelete: false })
      .populate('role', 'name description');
  }

  // Update - Cập nhật user
  async updateUser(id, updateData) {
    try {
      // Nếu có password mới thì hash
      if (updateData.password) {
        const saltRounds = 10;
        updateData.password = await bcrypt.hash(updateData.password, saltRounds);
      }
      
      return await User.findOneAndUpdate(
        { _id: id, isDelete: false },
        updateData,
        { new: true, runValidators: true }
      ).populate('role', 'name description').select('-password');
    } catch (error) {
      if (error.code === 11000) {
        if (error.keyPattern.username) {
          throw new Error('Username already exists');
        }
        if (error.keyPattern.email) {
          throw new Error('Email already exists');
        }
      }
      throw error;
    }
  }

  // Delete - Xóa mềm user
  async softDeleteUser(id) {
    return await User.findOneAndUpdate(
      { _id: id, isDelete: false },
      { isDelete: true },
      { new: true }
    ).select('-password');
  }

  // Utility - Kiểm tra password
  async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }

  // Utility - Tăng login count
  async incrementLoginCount(id) {
    return await User.findOneAndUpdate(
      { _id: id, isDelete: false },
      { $inc: { loginCount: 1 } },
      { new: true }
    );
  }

  // Utility - Kiểm tra user có tồn tại không
  async userExists(id) {
    const user = await User.findOne({ _id: id, isDelete: false });
    return !!user;
  }
}

module.exports = new UserService();
