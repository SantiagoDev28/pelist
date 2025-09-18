import { useState, useEffect } from "react";
import MovieSearch from "../components/MovieSearch";
import MovieList from "../components/MovieList";
import AddMovieForm from "../components/AddMovieForm";
import movieService from "../../../services/movieService";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("movies");
  const [movies, setMovies] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    setLoading(true);
    try {
      const data = await movieService.getUserMovies();
      setMovies(data || []);
    } catch (error) {
      console.error("Error al cargar películas:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchResults = (results) => {
    setSearchResults(results);
  };

  const handleDeleteMovie = async (movieId) => {
    try {
      const result = await movieService.deleteMovie(movieId);
      if (result.success !== false) {
        setMovies((prev) => prev.filter((movie) => movie.movie_id !== movieId));
      }
    } catch (error) {
      console.error("Error al eliminar película:", error);
    }
  };

  const handleMovieAdded = () => {
    loadMovies();
  };

  const tabs = [
    { id: "movies", label: "Mis Películas", icon: "🎬" },
    { id: "search", label: "Buscar", icon: "🔍" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-3xl font-bold text-red-700">PeList</h1>
              <p className="text-gray-600">
                Tu colección de películas favoritas
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm text-gray-500">
                {movies.length} película{movies.length !== 1 ? "s" : ""}
              </div>
              <button
                onClick={() => setShowAddForm(true)}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors duration-200"
              >
                + Agregar Película
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                  activeTab === tab.id
                    ? "border-red-500 text-red-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "movies" && (
          <div>
            <MovieList
              movies={movies}
              onDeleteMovie={handleDeleteMovie}
              loading={loading}
            />
          </div>
        )}

        {activeTab === "search" && (
          <div>
            <MovieSearch
              onSearchResults={handleSearchResults}
              onLoading={setLoading}
            />
            <MovieList
              movies={searchResults}
              onDeleteMovie={handleDeleteMovie}
              loading={loading}
            />
          </div>
        )}
      </div>

      {/* Modal para agregar película */}
      {showAddForm && (
        <AddMovieForm
          onMovieAdded={handleMovieAdded}
          onClose={() => setShowAddForm(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;
