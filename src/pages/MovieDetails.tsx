import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../Components/Loader";
import { ArrowLeft, Star } from "lucide-react";

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) fetchMovie();
  }, [id]);

  const fetchMovie = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://www.omdbapi.com/?apikey=8ae9e544&i=${id}&plot=full`
      );

      const data = await response.json();

      if (data.Response === "False") {
        setError(data.Error || "Movie not found");
        setMovie(null);
      } else {
        setMovie(data);
      }
    } catch {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  if (loading) return <Loader />;

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-400">
        ❌ {error}
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white p-6">

      
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded mb-6"
      >
        <ArrowLeft size={18} />
        Back
      </button>

      
      <div className="max-w-5xl mx-auto bg-white/10 backdrop-blur-lg border border-white/10 rounded-xl p-6 shadow-lg">

        <div className="grid md:grid-cols-2 gap-8">

          
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="rounded-lg w-full h-[450px] object-cover"
          />

          
          <div>
            <h1 className="text-4xl font-bold mb-4">
              {movie.Title}
            </h1>

            <p className="text-gray-300 mb-2">
              <b>Year:</b> {movie.Year}
            </p>

            <p className="text-gray-300 mb-2">
              <b>Genre:</b> {movie.Genre}
            </p>

            <p className="text-gray-300 mb-2">
              <b>Director:</b> {movie.Director}
            </p>

            <p className="text-gray-300 mb-2">
              <b>Actors:</b> {movie.Actors}
            </p>

            <p className="text-gray-300 mb-2">
              <b>Runtime:</b> {movie.Runtime}
            </p>

            
            <div className="flex items-center gap-2 mt-2">
              <Star className="text-yellow-400" size={18} />
              <span>{movie.imdbRating}</span>
            </div>

            
            <p className="mt-4 text-gray-200 leading-relaxed">
              {movie.Plot}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;