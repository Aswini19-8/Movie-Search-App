import { Link } from "react-router-dom";
import { type Movie } from "../types/movie";
import { Heart, Bookmark } from "lucide-react";

interface Props {
  movie: Movie;
}

function MovieCard({ movie }: Props) {

  
  const addToFavorites = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const stored = localStorage.getItem("favorites");
    let fav: Movie[] = stored ? JSON.parse(stored) : [];

    if (!fav.some((m) => m.imdbID === movie.imdbID)) {
      fav.push(movie);
      localStorage.setItem("favorites", JSON.stringify(fav));
    }
  };

  
  const addToWatchlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const stored = localStorage.getItem("watchlist");
    let list: Movie[] = stored ? JSON.parse(stored) : [];

    if (!list.some((m) => m.imdbID === movie.imdbID)) {
      list.push(movie);
      localStorage.setItem("watchlist", JSON.stringify(list));
    }
  };

  return (
    <Link to={`/movie/${movie.imdbID}`}>
      <div className="relative group bg-white/10 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300">

        
        <div className="absolute top-2 right-2 flex gap-2 z-10">

          <button
            onClick={addToFavorites}
            className="bg-black/60 hover:bg-red-500 p-2 rounded-full"
          >
            <Heart size={14} className="text-white" />
          </button>

          <button
            onClick={addToWatchlist}
            className="bg-black/60 hover:bg-blue-500 p-2 rounded-full"
          >
            <Bookmark size={14} className="text-white" />
          </button>

        </div>

        {/* IMAGE */}
        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/300x450"
          }
          className="h-80 w-full object-cover"
        />

        {/* INFO */}
        <div className="p-3">
          <h2 className="text-white font-semibold truncate">
            {movie.Title}
          </h2>
          <p className="text-gray-400 text-sm">
            {movie.Year}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;