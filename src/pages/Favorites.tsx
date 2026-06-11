import { useEffect, useState } from "react";
import MovieCard from "../Components/MovieCard";
import { type Movie } from "../types/movie";
import { Heart } from "lucide-react";

function Favorites() {
  const [favorites, setFavorites] = useState<Movie[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("favorites");
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  const removeFavorite = (id: string) => {
    const updated = favorites.filter((movie) => movie.imdbID !== id);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white p-6">

      
      <div className="flex items-center justify-center gap-3 mb-10">
        <Heart className="text-red-500" />
        <h1 className="text-4xl font-bold">
          My Favorites
        </h1>
      </div>

     
      {favorites.length === 0 ? (
        <p className="text-center text-gray-400">
          No favorite movies yet ❤️
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {favorites.map((movie) => (
            <div key={movie.imdbID} className="relative">

              <MovieCard movie={movie} />

             
              <button
                onClick={() => removeFavorite(movie.imdbID)}
                className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-xs"
              >
                Remove
              </button>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;