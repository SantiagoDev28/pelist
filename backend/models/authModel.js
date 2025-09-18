import db from "../database/connection.js";


class AuthModel {
  static async login(email, password) {
    console.log("=== AuthModel.login ===");
    console.log("Email:", email);
    console.log("Password:", password ? "***" : "undefined");
    
    try {
      // ✅ Primero buscar el usuario por email
      const query = "SELECT * FROM users WHERE user_email = ?";
      const results = await db.executeQuery(query, [email]);
      
      console.log("Query results:", results);
      console.log("Results data:", results.data);
      console.log("User found:", results.data.length > 0);
      
      if (!results.data || results.data.length === 0) {
        console.log("❌ No user found with email:", email);
        return null;
      }
      
      const user = results.data[0];
      console.log("User from DB:", user);
      
      // ✅ Verificar contraseña
      // Si usas contraseñas en texto plano (NO recomendado):
      if (user.user_password === password) {
        console.log(" Password match - text comparison");
        return user;
      }
      
      console.log("❌ Password doesn't match");
      return null;
      
    } catch (error) {
      console.error("Error in AuthModel.login:", error);
      throw error;
    }
  }
  
  static async register(name, email, password) {
    try {
      // Si usas bcrypt:
      // const hashedPassword = await bcrypt.hash(password, 10);
      
      const query = `
        INSERT INTO users (user_name, user_email, user_password) 
        VALUES (?, ?, ?)
      `;
      
      const results = await db.executeQuery(query, [
        name, 
        email, 
        password // o hashedPassword si usas bcrypt
      ]);
      
      return {
        success: true,
        message: "User registered successfully",
        userId: results.data.insertId
      };
      
    } catch (error) {
      console.error("Error in AuthModel.register:", error);
      throw error;
    }
  }
  
  static async emailExists(email) {
    try {
      const query = "SELECT user_id FROM users WHERE user_email = ?";
      const results = await db.executeQuery(query, [email]);
      return results.data.length > 0;
    } catch (error) {
      console.error("Error in AuthModel.emailExists:", error);
      throw error;
    }
  }
}

export default AuthModel;