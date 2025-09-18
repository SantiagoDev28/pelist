import { useState } from "react";

const MovieCard = ({ movie, onDeleteMovie }) => {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!onDeleteMovie) return;

    if (
      !window.confirm("¿Estás seguro de que quieres eliminar esta película?")
    ) {
      return;
    }

    setLoading(true);
    try {
      await onDeleteMovie(movie.movie_id);
    } catch (error) {
      console.error("Error al eliminar película:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Imagen de la película */}
      <div className="relative h-64 bg-gray-200">
        {movie.poster_url && movie.poster_url !== "N/A" ? (
          <img
            src={movie.poster_url}
            alt={movie.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src =
                "https://via.placeholder.com/300x450?text=No+Image";
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200">
            <span className="text-gray-500 text-sm">Sin imagen</span>
          </div>
        )}

        {/* Botón de eliminar */}
        <button
          onClick={handleDelete}
          disabled={loading}
          className={`absolute top-2 right-2 p-2 rounded-full transition-colors duration-200 bg-red-500 text-white hover:bg-red-600 ${
            loading ? "opacity-50" : ""
          }`}
        >
          {loading ? (
            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Información de la película */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {movie.title}
        </h3>

        <div className="space-y-1 text-sm text-gray-600">
          <p>
            <span className="font-medium">Año:</span> {movie.year}
          </p>
          <p>
            <span className="font-medium">Director:</span> {movie.director}
          </p>
          <p>
            <span className="font-medium">Género:</span> {movie.genre}
          </p>
        </div>

        {/* Fecha de agregado */}
        <div className="mt-3 text-xs text-gray-500">
          Agregado: {new Date(movie.created_at).toLocaleDateString()}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
