import api from "../api/apiConnection";
import axios from "axios";

const OMDB_API_KEY = "869f6aad";
const OMDB_BASE_URL = "http://www.omdbapi.com/";

const movieService = {
  // Obtener póster de película desde OMDb API
  getMoviePoster: async (title, year = "") => {
    try {
      const res = await axios.get(OMDB_BASE_URL, {
        params: {
          apikey: OMDB_API_KEY,
          t: title,
          y: year,
          type: "movie",
        },
      });
      
      if (res.data.Response === "True") {
        return {
          poster: res.data.Poster !== "N/A" ? res.data.Poster : null,
          imdbId: res.data.imdbID,
          plot: res.data.Plot,
          rating: res.data.imdbRating,
          genre: res.data.Genre,
          director: res.data.Director,
          year: res.data.Year,
        };
      } else {
        return { poster: null, error: res.data.Error };
      }
    } catch (error) {
      console.error("Error al obtener póster:", error);
      return { poster: null, error: error.message };
    }
  },

  // CRUD de películas favoritas
  // Obtener todas las películas del usuario
  getUserMovies: async () => {
    try {
      // ✅ Correcto: GET sin data, el userId viene del token JWT
      const res = await api.get("/movies");
      
      // Ajustar según la estructura de respuesta de tu API
      return res.data.data || res.data.movies || [];
    } catch (error) {
      console.error("Error al obtener películas:", error);
      
      // Si es error de autenticación, redirigir al login
      if (error.response?.status === 401 || error.response?.status === 403) {
        // Opcional: limpiar token y redirigir
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
      
      return [];
    }
  },

  // Obtener película por ID
  getMovieById: async (id) => {
    try {
      // ✅ Correcto: GET con parámetro en URL, userId viene del token
      const res = await api.get(`/movies/${id}`);
      return res.data.data || res.data.movie;
    } catch (error) {
      console.error("Error al obtener película:", error);
      
      if (error.response?.status === 401 || error.response?.status === 403) {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
      
      return null;
    }
  },

  // Agregar película a favoritos
  addMovie: async (movieData) => {
    try {
      // ✅ Correcto: POST con datos en el body, userId viene del token
      // No necesitas agregar userId manualmente
      const res = await api.post("/movies", movieData);
      return res.data;
    } catch (error) {
      console.error("Error al agregar película:", error);
      
      if (error.response?.status === 401 || error.response?.status === 403) {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
      
      return { 
        success: false, 
        error: error.response?.data?.message || error.message 
      };
    }
  },

  // Actualizar película
  updateMovie: async (id, movieData) => {
    try {
      // ✅ Correcto: PUT con datos en el body, userId viene del token
      const res = await api.put(`/movies/${id}`, movieData);
      return res.data;
    } catch (error) {
      console.error("Error al actualizar película:", error);
      
      if (error.response?.status === 401 || error.response?.status === 403) {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
      
      return { 
        success: false, 
        error: error.response?.data?.message || error.message 
      };
    }
  },

  // Eliminar película
  deleteMovie: async (id) => {
    try {
      // ✅ Correcto: DELETE sin data adicional, userId viene del token
      const res = await api.delete(`/movies/${id}`);
      return res.data;
    } catch (error) {
      console.error("Error al eliminar película:", error);
      
      if (error.response?.status === 401 || error.response?.status === 403) {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
      
      return { 
        success: false, 
        error: error.response?.data?.message || error.message 
      };
    }
  },

  // Buscar películas
  searchMovies: async (query) => {
    try {
      // ✅ Correcto: GET con query parameters, userId viene del token
      const res = await api.get("/movies/search", {
        params: { searchTerm: query } // o params: { q: query } según tu backend
      });
      return res.data.data || res.data.movies || [];
    } catch (error) {
      console.error("Error al buscar películas:", error);
      
      if (error.response?.status === 401 || error.response?.status === 403) {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
      
      return [];
    }
  },

  // Método para verificar si una película ya existe
  checkMovieExists: async (imdbId) => {
    try {
      const res = await api.get(`/movies/check/${imdbId}`);
      return res.data.exists || false;
    } catch (error) {
      console.error("Error al verificar película:", error);
      return false;
    }
  }
};

export default movieService;