import { useState, useEffect } from "react";
import movieService from "../../../services/movieService";
import MovieList from "./MovieList";

const FavoritesList = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    setLoading(true);
    try {
      const data = await movieService.getFavorites();
      setFavorites(data || []);
    } catch (error) {
      console.error("Error al cargar favoritos:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = async (imdbId) => {
    try {
      // Remover de la lista local
      setFavorites((prev) => prev.filter((movie) => movie.imdbID !== imdbId));
    } catch (error) {
      console.error("Error al actualizar favoritos:", error);
      // Recargar la lista en caso de error
      loadFavorites();
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-gray-600">Cargando favoritos...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Mis Películas Favoritas
        </h2>
        <p className="text-gray-600">
          {favorites.length} película{favorites.length !== 1 ? "s" : ""}{" "}
          guardada{favorites.length !== 1 ? "s" : ""}
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-gray-500 text-lg mb-2">
            No tienes películas favoritas
          </div>
          <p className="text-gray-400">
            Busca películas y agrega algunas a tus favoritos
          </p>
        </div>
      ) : (
        <MovieList
          movies={favorites}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
        />
      )}
    </div>
  );
};

export default FavoritesList;
