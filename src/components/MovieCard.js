import React from "react";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {

  const addFavorite = () => {
    let fav = JSON.parse(localStorage.getItem("favorites")) || [];
    fav.push(movie);
    localStorage.setItem("favorites", JSON.stringify(fav));
  };

  return (
    <div className="movie-card">
      
      <Link to={`/movie/${movie.imdbID}`}>
        <img src={movie.Poster} alt={movie.Title} />
      </Link>

      <div className="movie-info">
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>

        <button onClick={addFavorite}>⭐ Add Favorite</button>
      </div>

    </div>
  );
}

export default MovieCard;