import { useState } from "react";

interface Props {
  onSearch: (movie: string) => void;
}

function SearchBar({ onSearch }: Props) {
  const [value, setValue] = useState("");

  const handleSearch = () => {
    if (!value.trim()) return;
    onSearch(value);
    setValue(""); // clear input after search
  };

  return (
    <div className="flex justify-center mb-8">
      <div className="flex bg-white/10 backdrop-blur-md border border-white/20 rounded-xl overflow-hidden w-80">

        
        <input
          type="text"
          value={value}
          placeholder="Search movies..."
          className="flex-1 px-4 py-3 bg-transparent text-white outline-none placeholder-gray-400"
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSearch();
          }}
        />

       
        <button
          onClick={handleSearch}
          className="bg-blue-600 hover:bg-blue-700 px-5 text-white transition"
        >
          Search
        </button>
      </div>
    </div>
  );
}

export default SearchBar;