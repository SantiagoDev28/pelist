import { Router } from "express";
import MovieController from "../controllers/movieController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";
const movieRoutes = Router();

// Rutas de películas
movieRoutes.get("/", verifyToken, MovieController.getUserMovies);
movieRoutes.get("/search", verifyToken, MovieController.searchMovies);
movieRoutes.get("/:id", verifyToken, MovieController.getMovieById);
movieRoutes.post("/", verifyToken, MovieController.addMovie);
movieRoutes.put("/:id", verifyToken, MovieController.updateMovie);
movieRoutes.delete("/:id", verifyToken, MovieController.deleteMovie);

export default movieRoutes;
