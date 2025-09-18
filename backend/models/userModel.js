import db from "../database/connection.js";

class UserModel {
    static async getUserById(id) {
        const query = "SELECT * FROM users WHERE user_id = ?";
        const results = await db.executeQuery(query, [id]);
        return results.data;
    }

    static async getUserByEmail(email) {
        const query = "SELECT * FROM users WHERE user_email = ?";
        const results = await db.executeQuery(query, [email]);
        return results.data;
    }

    static async deleteUser(id) {
        const query = "DELETE FROM users WHERE user_id = ?";
        const results = await db.executeQuery(query, [id]);
        return results.data;
    }

    static async updateUser(id, user) {
        const query = "UPDATE users SET ? WHERE user_id = ?";
        const results = await db.executeQuery(query, [user, id]);
        return results.data;
    }

}

export default UserModel;

