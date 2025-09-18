import MovieCard from "./MovieCard";

const MovieList = ({ movies, onDeleteMovie, loading = false }) => {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 border-2 border-red-600 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-gray-600">Cargando películas...</span>
        </div>
      </div>
    );
  }

  if (!movies || movies.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500 text-lg mb-2">
          No tienes películas guardadas
        </div>
        <p className="text-gray-400">Agrega algunas películas a tu colección</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.movie_id}
          movie={movie}
          onDeleteMovie={onDeleteMovie}
        />
      ))}
    </div>
  );
};

export default MovieList;
