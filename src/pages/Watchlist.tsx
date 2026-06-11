import { useEffect, useState } from "react";
import MovieCard from "../Components/MovieCard";
import { type Movie } from "../types/movie";
import { List } from "lucide-react";

function Watchlist() {
  const [watchlist, setWatchlist] = useState<Movie[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("watchlist");
    if (saved) {
      setWatchlist(JSON.parse(saved));
    }
  }, []);

  const removeFromWatchlist = (id: string) => {
    const updated = watchlist.filter((m) => m.imdbID !== id);
    setWatchlist(updated);
    localStorage.setItem("watchlist", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white p-6">

      
      <div className="flex items-center justify-center gap-3 mb-10">
        <List className="text-cyan-400" />
        <h1 className="text-4xl font-bold">My Watchlist</h1>
      </div>

      
      {watchlist.length === 0 ? (
        <p className="text-center text-gray-400">
          Your watchlist is empty 📌
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {watchlist.map((movie) => (
            <div key={movie.imdbID} className="relative">

              <MovieCard movie={movie} />

           
              <button
                onClick={() => removeFromWatchlist(movie.imdbID)}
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

export default Watchlist;