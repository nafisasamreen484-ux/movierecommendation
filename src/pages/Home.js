import React, { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";

const API_KEY = "2f0a2f6e";

function Home() {

  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchMovies = async (query = "movie", year = "2024") => {

    setLoading(true);

    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}&y=${year}`
    );

    const data = await res.json();

    setMovies(data.Search || []);
    setLoading(false);
  };

  // show latest movies when page opens
  useEffect(() => {
    fetchMovies("movie", "2024");
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (search.trim() === "") return;

    fetchMovies(search);
  };

  return (
    <div>

      {/* Category Buttons */}

      <div className="category-buttons">

        <button onClick={() => fetchMovies("telugu", "2024")}>
          Latest Tollywood
        </button>

        <button onClick={() => fetchMovies("hindi", "2024")}>
          Latest Bollywood
        </button>

        <button onClick={() => fetchMovies("movie", "2025")}>
          Latest Hollywood
        </button>

      </div>

      {/* Search */}

      <div className="search-box">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Search movies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type="submit">Search</button>
        </form>
      </div>

      {/* Loading */}

      {loading && <h2 style={{textAlign:"center"}}>Loading movies...</h2>}

      {/* Movies */}

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>

    </div>
  );
}

export default Home;