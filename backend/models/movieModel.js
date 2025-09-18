import db from "../database/connection.js";

class MovieModel {
  // Obtener todas las películas favoritas del usuario
  static async getUserMovies(userId) {
    const query = `
      SELECT m.*, u.user_name 
      FROM movies m 
      JOIN users u ON m.user_id = u.user_id 
      WHERE m.user_id = ?
      ORDER BY m.created_at DESC
    `;
    const results = await db.executeQuery(query, [userId]);
    return results.data;
  }

  // Obtener una película específica
  static async getMovieById(movieId, userId) {
    const query = `
      SELECT m.*, u.user_name 
      FROM movies m 
      JOIN users u ON m.user_id = u.user_id 
      WHERE m.movie_id = ? AND m.user_id = ?
    `;
    const results = await db.executeQuery(query, [movieId, userId]);
    return results.data[0] || null;
  }

  // Agregar película a favoritos
  static async addMovie(userId, movieData) {
    const { title, year, director, genre, imdb_id, poster_url } = movieData;
    const query = `
      INSERT INTO movies (user_id, title, year, director, genre, imdb_id, poster_url) 
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    const results = await db.executeQuery(query, [
      userId,
      title,
      year,
      director,
      genre,
      imdb_id,
      poster_url,
    ]);
    return results.data;
  }

  // Actualizar película
  static async updateMovie(movieId, userId, movieData) {
    const { title, year, director, genre, imdb_id, poster_url } = movieData;
    const query = `
      UPDATE movies 
      SET title = ?, year = ?, director = ?, genre = ?, imdb_id = ?, poster_url = ?
      WHERE movie_id = ? AND user_id = ?
    `;
    const results = await db.executeQuery(query, [
      title,
      year,
      director,
      genre,
      imdb_id,
      poster_url,
      movieId,
      userId,
    ]);
    return results.data;
  }

  // Eliminar película de favoritos
  static async deleteMovie(movieId, userId) {
    const query = "DELETE FROM movies WHERE movie_id = ? AND user_id = ?";
    const results = await db.executeQuery(query, [movieId, userId]);
    return results.data;
  }

  // Verificar si la película ya existe para el usuario
  static async movieExists(userId, imdbId) {
    const query =
      "SELECT movie_id FROM movies WHERE user_id = ? AND imdb_id = ?";
    const results = await db.executeQuery(query, [userId, imdbId]);
    return results.data.length > 0;
  }

  // Buscar películas por título
  static async searchMovies(userId, searchTerm) {
    const query = `
      SELECT m.*, u.user_name 
      FROM movies m 
      JOIN users u ON m.user_id = u.user_id 
      WHERE m.user_id = ? AND (
        m.title LIKE ? OR 
        m.director LIKE ? OR 
        m.genre LIKE ?
      )
      ORDER BY m.created_at DESC
    `;
    const searchPattern = `%${searchTerm}%`;
    const results = await db.executeQuery(query, [
      userId,
      searchPattern,
      searchPattern,
      searchPattern,
    ]);
    return results.data;
  }
}

export default MovieModel;
