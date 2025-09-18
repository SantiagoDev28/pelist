import { useState } from "react";
import movieService from "../../../services/movieService";

const AddMovieForm = ({ onMovieAdded, onClose }) => {
  const [formData, setFormData] = useState({
    title: "",
    year: "",
    director: "",
    genre: "",
  });
  const [loading, setLoading] = useState(false);
  const [posterData, setPosterData] = useState(null);
  const [message, setMessage] = useState("");

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleGetPoster = async () => {
    if (!formData.title.trim()) {
      setMessage("Por favor ingresa el título de la película");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const posterInfo = await movieService.getMoviePoster(
        formData.title,
        formData.year
      );
      setPosterData(posterInfo);

      if (posterInfo.poster) {
        setMessage("¡Póster encontrado! Puedes agregar la película.");
        // Auto-completar campos si están disponibles
        if (posterInfo.director && !formData.director) {
          setFormData((prev) => ({ ...prev, director: posterInfo.director }));
        }
        if (posterInfo.genre && !formData.genre) {
          setFormData((prev) => ({ ...prev, genre: posterInfo.genre }));
        }
        if (posterInfo.year && !formData.year) {
          setFormData((prev) => ({ ...prev, year: posterInfo.year }));
        }
      } else {
        setMessage(
          "No se encontró póster para esta película, pero puedes agregarla igual."
        );
      }
    } catch (error) {
      setMessage("Error al buscar póster");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.year.trim()) {
      setMessage("Título y año son requeridos");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const movieData = {
        title: formData.title,
        year: formData.year,
        director: formData.director || "No especificado",
        genre: formData.genre || "No especificado",
        imdb_id: posterData?.imdbId || null,
        poster_url: posterData?.poster || null,
      };

      const result = await movieService.addMovie(movieData);

      if (result.success !== false) {
        setMessage("¡Película agregada exitosamente!");
        onMovieAdded();
        // Reset form
        setFormData({ title: "", year: "", director: "", genre: "" });
        setPosterData(null);
        setTimeout(() => {
          onClose();
        }, 1500);
      } else {
        setMessage(result.message || "Error al agregar película");
      }
    } catch (error) {
      setMessage("Error al agregar película");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">
              Agregar Película
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Título *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                placeholder="Ej: The Godfather"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Año *
              </label>
              <input
                type="text"
                name="year"
                value={formData.year}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                placeholder="Ej: 1972"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Director
              </label>
              <input
                type="text"
                name="director"
                value={formData.director}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                placeholder="Ej: Francis Ford Coppola"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Género
              </label>
              <input
                type="text"
                name="genre"
                value={formData.genre}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                placeholder="Ej: Drama, Crime"
              />
            </div>

            {/* Botón para obtener póster */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleGetPoster}
                disabled={loading || !formData.title.trim()}
                className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Buscando..." : "Obtener Póster"}
              </button>
            </div>

            {/* Vista previa del póster */}
            {posterData?.poster && (
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-2">
                  Vista previa del póster:
                </p>
                <img
                  src={posterData.poster}
                  alt="Póster de la película"
                  className="w-32 h-48 object-cover mx-auto rounded-md shadow-md"
                />
              </div>
            )}

            {/* Mensaje */}
            {message && (
              <div
                className={`text-sm p-3 rounded-md ${
                  message.includes("exitosamente") ||
                  message.includes("encontrado")
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {message}
              </div>
            )}

            {/* Botones de acción */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={
                  loading || !formData.title.trim() || !formData.year.trim()
                }
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Agregando..." : "Agregar Película"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddMovieForm;
