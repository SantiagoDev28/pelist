import UserModel from "../models/userModel.js";

class UserController {
  static async getUserById(req, res) {
    const { id } = req.params;
    try {
      const user = await UserModel.getUserById(id);
      res.json(user);
    } catch (error) {
      res.status(404).json({ message: "User not found" });
      res.status(500).json({ message: error.message });
    }
  }

  static async getUserByEmail(req, res) {
    const { email } = req.params;
    try {
      const user = await UserModel.getUserByEmail(email);
      res.json(user);
    } catch (error) {
      res.status(404).json({ message: "User not found" });
    }
  }

  static async deleteUser(req, res) {
    const { id } = req.params;
    try {
      const user = await UserModel.deleteUser(id);
      res.json(user);
    } catch (error) {
      res.status(404).json({ message: "User not found" });
    }
  }

  static async updateUser(req, res) {
    const { id } = req.params;
    const { user } = req.body;
    try {
      const user = await UserModel.updateUser(id, user);
      res.json(user);
    } catch (error) {
      res.status(404).json({ message: "User not found" });
    }
  }
}

export default UserController;