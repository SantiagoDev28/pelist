import AuthModel from "../models/authModel.js";
import jwt from "jsonwebtoken";

class AuthController {
  static async login(req, res) {
    try {
      const { user_email, user_password } = req.body;

      if (!user_email || !user_password) {
        return res
          .status(400)
          .json({ message: "Email and password are required" });
      }

      const user = await AuthModel.login(user_email, user_password);
      console.log("Usuario encontrado:", user);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      //crear token después de validar usuario
      const token = jwt.sign(
        { userId: user.user_id },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
      );

      return res.json({
        success: true,
        token,
        user: {
          id: user.user_id,
          name: user.user_name,
          email: user.user_email,
        },
      });
    } catch (error) {
      console.error("Login error:", error);
      return res.status(500).json({ message: error.message });
    }
  }

  static async register(req, res) {
    try {
      const { user_name, user_email, user_password } = req.body;
      if (!user_name || !user_email || !user_password) {
        return res
          .status(400)
          .json({ message: "Name, email and password are required" });
      }

      const exists = await AuthModel.emailExists(user_email);
      if (exists) {
        return res.status(409).json({ message: "Email already registered" });
      }

      const user = await AuthModel.register(
        user_name,
        user_email,
        user_password
      );

      return res.status(201).json(user);
    } catch (error) {
      if (error && error.code === "ER_DUP_ENTRY") {
        return res.status(409).json({ message: "Email already registered" });
      }
      return res.status(500).json({ message: error.message });
    }
  }
}

export default AuthController;