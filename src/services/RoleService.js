const Role = require('../models/Role');

class RoleService {
  // Create - Tạo role mới
  async createRole(roleData) {
    try {
      const role = new Role(roleData);
      return await role.save();
    } catch (error) {
      if (error.code === 11000) {
        throw new Error('Role name already exists');
      }
      throw error;
    }
  }

  // Read - Lấy tất cả roles (không bao gồm đã xóa mềm)
  async getAllRoles() {
    return await Role.find({ isDelete: false }).sort({ createdAt: -1 });
  }

  // Read - Lấy role theo ID
  async getRoleById(id) {
    return await Role.findOne({ _id: id, isDelete: false });
  }

  // Update - Cập nhật role
  async updateRole(id, updateData) {
    try {
      return await Role.findOneAndUpdate(
        { _id: id, isDelete: false },
        updateData,
        { new: true, runValidators: true }
      );
    } catch (error) {
      if (error.code === 11000) {
        throw new Error('Role name already exists');
      }
      throw error;
    }
  }

  // Delete - Xóa mềm role
  async softDeleteRole(id) {
    return await Role.findOneAndUpdate(
      { _id: id, isDelete: false },
      { isDelete: true },
      { new: true }
    );
  }

  // Utility - Kiểm tra role có tồn tại không
  async roleExists(id) {
    const role = await Role.findOne({ _id: id, isDelete: false });
    return !!role;
  }

  // Utility - Lấy role theo tên
  async getRoleByName(name) {
    return await Role.findOne({ name, isDelete: false });
  }
}

module.exports = new RoleService();
