import { useEffect, useState } from "react";
import SearchBar from "../Components/SearchBar";
import MovieCard from "../Components/MovieCard";
import Loader from "../Components/Loader";
import { type Movie } from "../types/movie";
import { TriangleAlert, Film } from "lucide-react";

function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  const [recentSearches, setRecentSearches] = useState<string[]>([]);

  const API_KEY = "8ae9e544";

 
  useEffect(() => {
    const saved = localStorage.getItem("recent");
    if (saved) setRecentSearches(JSON.parse(saved));
  }, []);

  const saveRecent = (term: string) => {
    let updated = [term, ...recentSearches.filter(t => t !== term)];
    updated = updated.slice(0, 5);

    setRecentSearches(updated);
    localStorage.setItem("recent", JSON.stringify(updated));
  };

  const searchMovies = async (movieName: string, pageNumber = 1) => {
    if (!movieName.trim()) return;

    setSearchTerm(movieName);
    setLoading(true);
    setError("");
    setPage(pageNumber);

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${movieName}&page=${pageNumber}`
      );

      const data = await response.json();

      if (data.Response === "False") {
        setMovies([]);
        setError("No movies found");
        setTotalResults(0);
      } else {
        setMovies(data.Search);
        setTotalResults(parseInt(data.totalResults));
        saveRecent(movieName);
      }
    } catch {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  const totalPages = Math.ceil(totalResults / 10);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white p-6">

      
      <div className="flex items-center justify-center gap-3 mb-6">
        <Film size={40} />
        <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Movie Search App
        </h1>
      </div>

     
      <SearchBar onSearch={(val) => searchMovies(val, 1)} />

     
      {recentSearches.length > 0 && (
        <div className="flex gap-2 flex-wrap justify-center mb-6">
          {recentSearches.map((term, i) => (
            <button
              key={i}
              onClick={() => searchMovies(term, 1)}
              className="bg-white/10 px-3 py-1 rounded-full text-sm hover:bg-white/20"
            >
              {term}
            </button>
          ))}
        </div>
      )}

      
      {loading && <Loader />}

      
      {error && (
        <div className="flex justify-center items-center gap-2 text-red-400 mt-6">
          <TriangleAlert size={20} />
          <p>{error}</p>
        </div>
      )}

      
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>

      
      {totalPages > 1 && (
        <div className="flex justify-center gap-3 mt-10">
          <button
            disabled={page === 1}
            onClick={() => searchMovies(searchTerm, page - 1)}
            className="px-4 py-2 bg-white/10 rounded disabled:opacity-30"
          >
            Prev
          </button>

          <span className="px-4 py-2">
            {page} / {totalPages}
          </span>

          <button
            disabled={page === totalPages}
            onClick={() => searchMovies(searchTerm, page + 1)}
            className="px-4 py-2 bg-white/10 rounded disabled:opacity-30"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default Home;