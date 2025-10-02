const User = require('../models/User');

class ActivationService {
  // Hàm activate user bằng email và username
  async activateUser(email, username) {
    try {
      // Tìm user với email và username khớp, chưa bị xóa mềm
      const user = await User.findOne({
        email: email,
        username: username,
        isDelete: false
      }).populate('role', 'name description');

      if (!user) {
        throw new Error('User not found with provided email and username');
      }

      // Kiểm tra user đã được activate chưa
      if (user.status === true) {
        return {
          success: false,
          message: 'User is already activated',
          user: {
            id: user._id,
            username: user.username,
            email: user.email,
            fullName: user.fullName,
            status: user.status,
            role: user.role
          }
        };
      }

      // Activate user (chuyển status về true)
      const updatedUser = await User.findOneAndUpdate(
        { _id: user._id },
        { status: true },
        { new: true }
      ).populate('role', 'name description').select('-password');

      return {
        success: true,
        message: 'User activated successfully',
        user: {
          id: updatedUser._id,
          username: updatedUser.username,
          email: updatedUser.email,
          fullName: updatedUser.fullName,
          status: updatedUser.status,
          role: updatedUser.role,
          loginCount: updatedUser.loginCount,
          createdAt: updatedUser.createdAt,
          updatedAt: updatedUser.updatedAt
        }
      };

    } catch (error) {
      throw error;
    }
  }

  // Hàm deactivate user (bonus)
  async deactivateUser(email, username) {
    try {
      const user = await User.findOne({
        email: email,
        username: username,
        isDelete: false
      }).populate('role', 'name description');

      if (!user) {
        throw new Error('User not found with provided email and username');
      }

      if (user.status === false) {
        return {
          success: false,
          message: 'User is already deactivated',
          user: {
            id: user._id,
            username: user.username,
            email: user.email,
            status: user.status
          }
        };
      }

      const updatedUser = await User.findOneAndUpdate(
        { _id: user._id },
        { status: false },
        { new: true }
      ).populate('role', 'name description').select('-password');

      return {
        success: true,
        message: 'User deactivated successfully',
        user: {
          id: updatedUser._id,
          username: updatedUser.username,
          email: updatedUser.email,
          status: updatedUser.status
        }
      };

    } catch (error) {
      throw error;
    }
  }

  // Kiểm tra trạng thái user
  async checkUserStatus(email, username) {
    try {
      const user = await User.findOne({
        email: email,
        username: username,
        isDelete: false
      }).populate('role', 'name description').select('-password');

      if (!user) {
        throw new Error('User not found with provided email and username');
      }

      return {
        success: true,
        user: {
          id: user._id,
          username: user.username,
          email: user.email,
          fullName: user.fullName,
          status: user.status,
          role: user.role,
          loginCount: user.loginCount
        }
      };

    } catch (error) {
      throw error;
    }
  }
}

module.exports = new ActivationService();
