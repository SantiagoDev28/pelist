import MovieModel from "../models/movieModel.js";

class MovieController {
  // Obtener todas las películas del usuario
  static async getUserMovies(req, res) {
    console.log("\n=== 🚀 getUserMovies INICIADO ===");
    console.log("Headers recibidos:", req.headers);
    console.log("req object keys:", Object.keys(req));
    console.log("req.userId:", req.userId);
    console.log("Tipo de req.userId:", typeof req.userId);
    console.log("req.userId === undefined:", req.userId === undefined);
    
    try {
      const userId = req.userId;
      
      // Verificar autenticación
      if (!userId) {
        console.log("❌ ERROR: userId no definido");
        return res.status(401).json({ 
          message: "Usuario no autenticado",
          debug: { userId, headers: req.headers }
        });
      }
      
      console.log("✅ userId válido:", userId);
      console.log("🔄 Llamando a MovieModel.getUserMovies...");
      
      const movies = await MovieModel.getUserMovies(userId);
      
      console.log("✅ Películas obtenidas:", movies?.length || 0);
      console.log("Datos:", movies);
      
      return res.json({
        success: true,
        data: movies || []
      });
      
    } catch (error) {
      console.log("\n❌ ERROR COMPLETO en getUserMovies:");
      console.log("Error name:", error.name);
      console.log("Error message:", error.message);
      console.log("Error stack:", error.stack);
      console.log("Error completo:", error);
      
      return res.status(500).json({ 
        message: "Error interno del servidor",
        error: error.message,
        stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
      });
    }
  }

  // Obtener una película específica
  static async getMovieById(req, res) {
    try {
      const { id } = req.params;
      const userId = req.body.userId ;
      const movie = await MovieModel.getMovieById(id, userId);

      if (!movie) {
        return res.status(404).json({ message: "Película no encontrada" });
      }

      res.status(200).json({ movie });
    } catch (error) {
      console.error("Error en getMovieById:", error);
      res.status(500).json({ message: error.message });
    }
  }

  // Agregar película a favoritos
  static async addMovie(req, res) {
    try {
      const userId = req.body.userId;
      const { title, year, director, genre, imdb_id, poster_url } = req.body;

      console.log("Datos recibidos:", {
        userId,
        title,
        year,
        director,
        genre,
        imdb_id,
        poster_url,
      });

      // Validar campos requeridos
      if (!title || !year) {
        return res.status(400).json({
          message: "Título y año son requeridos",
        });
      }

      // Verificar si ya existe (solo si hay imdb_id)
      if (imdb_id) {
        const exists = await MovieModel.movieExists(userId, imdb_id);
        if (exists) {
          return res.status(409).json({
            message: "Esta película ya está en tus favoritos",
          });
        }
      }

      const movieData = {
        title,
        year,
        director: director || "No especificado",
        genre: genre || "No especificado",
        imdb_id: imdb_id || null,
        poster_url: poster_url || null,
      };

      const result = await MovieModel.addMovie(userId, movieData);
      res.status(201).json({
        message: "Película agregada a favoritos",
        movie_id: result.insertId,
        success: true,
      });
    } catch (error) {
      console.error("Error en addMovie:", error);
      res.status(500).json({ message: error.message });
    }
  }

  // Actualizar película
  static async updateMovie(req, res) {
    try {
      const { id } = req.params;
      const userId = req.body.userId;
      const { title, year, director, genre, imdb_id, poster_url } = req.body;

      // Verificar que la película existe y pertenece al usuario
      const existingMovie = await MovieModel.getMovieById(id, userId);
      if (!existingMovie) {
        return res.status(404).json({ message: "Película no encontrada" });
      }

      const movieData = {
        title: title || existingMovie.title,
        year: year || existingMovie.year,
        director: director || existingMovie.director,
        genre: genre || existingMovie.genre,
        imdb_id: imdb_id || existingMovie.imdb_id,
        poster_url: poster_url || existingMovie.poster_url,
      };

      await MovieModel.updateMovie(id, userId, movieData);
      res.status(200).json({ message: "Película actualizada correctamente" });
    } catch (error) {
      console.error("Error en updateMovie:", error);
      res.status(500).json({ message: error.message });
    }
  }

  // Eliminar película
  static async deleteMovie(req, res) {
    try {
      const { id } = req.params;
      const userId = req.body.userId || 1;

      // Verificar que la película existe y pertenece al usuario
      const existingMovie = await MovieModel.getMovieById(id, userId);
      if (!existingMovie) {
        return res.status(404).json({ message: "Película no encontrada" });
      }

      await MovieModel.deleteMovie(id, userId);
      res
        .status(200)
        .json({ message: "Película eliminada correctamente", success: true });
    } catch (error) {
      console.error("Error en deleteMovie:", error);
      res.status(500).json({ message: error.message });
    }
  }

  // Buscar películas
  static async searchMovies(req, res) {
    try {
      const userId = req.body.userId;
      const { q } = req.query;

      if (!q) {
        return res
          .status(400)
          .json({ message: "Término de búsqueda requerido" });
      }

      const movies = await MovieModel.searchMovies(userId, q);
      res.status(200).json({ movies });
    } catch (error) {
      console.error("Error en searchMovies:", error);
      res.status(500).json({ message: error.message });
    }
  }
}

export default MovieController;
