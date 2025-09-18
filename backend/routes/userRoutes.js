import { Router } from "express";
import UserController from "../controllers/userController.js";

const userRoutes = Router();

userRoutes.get("/:id", UserController.getUserById);
userRoutes.get("/:email", UserController.getUserByEmail);
userRoutes.delete("/:id", UserController.deleteUser);
userRoutes.put("/:id", UserController.updateUser);

export default userRoutes;