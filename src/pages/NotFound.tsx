import { Link } from "react-router-dom";
import { Film } from "lucide-react";

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-900 text-white p-6">

      
      <Film size={60} className="text-cyan-400 mb-4 animate-pulse" />

      
      <h1 className="text-6xl font-bold mb-2">404</h1>
      <h2 className="text-2xl font-semibold mb-4">
        Page Not Found
      </h2>

      <p className="text-gray-400 text-center max-w-md mb-6">
        The page you are looking for doesn’t exist or has been moved.
      </p>

      
      <Link
        to="/"
        className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 transition rounded-lg font-medium"
      >
        Go Back Home
      </Link>
    </div>
  );
}

export default NotFound;