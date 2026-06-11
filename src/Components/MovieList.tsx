import MovieCard from "./MovieCard";
import { type Movie } from "../types/movie";

interface Props {
  movies: Movie[];
  loading?: boolean;
}

const MovieList = ({ movies, loading }: Props) => {
  if (loading) {
    return (
      <p className="text-center text-gray-400 mt-10">
        Loading movies...
      </p>
    );
  }

  if (!movies || movies.length === 0) {
    return (
      <p className="text-center text-gray-400 mt-10">
        No movies to display
      </p>
    );
  }

  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
      {movies.map((movie) => (
        <MovieCard key={movie.imdbID} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;