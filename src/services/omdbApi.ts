const API_KEY = "8ae9e544";

export const searchMovies = async (query: string) => {
  const response = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
  );

  return response.json();
};

export const getMovieDetails = async (id: string) => {
  const response = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
  );

  return response.json();
};