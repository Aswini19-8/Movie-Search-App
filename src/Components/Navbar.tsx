import { Film, Heart, Home } from "lucide-react";
import { Link } from "react-router-dom";
import { Bookmark } from "lucide-react";


const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 bg-black/40 backdrop-blur-lg border-b border-white/10 text-white">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">

       
        <div className="flex items-center gap-2">
          <Film className="text-cyan-400" />
          <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            MovieHub
          </h1>
        </div>

        
        <div className="flex items-center gap-6 text-sm">

          <Link
            to="/"
            className="flex items-center gap-1 hover:text-cyan-400 transition"
          >
            <Home size={18} />
            Home
          </Link>

          <Link
            to="/favorites"
            className="flex items-center gap-1 hover:text-red-400 transition"
          >
            <Heart size={18} />
            Favorites
          </Link>

          <Link
  to="/watchlist"
  className="flex items-center gap-1 hover:text-cyan-400"
>
  <Bookmark size={18} />
  Watchlist
</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;