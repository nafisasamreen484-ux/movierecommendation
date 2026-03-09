import React,{useEffect,useState} from "react";
import {useParams} from "react-router-dom";

const API_KEY= "2f0a2f6e";

function MovieDetails(){

  const {id} = useParams();

  const [movie,setMovie] = useState({});

  useEffect(()=>{

    fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`)
    .then(res=>res.json())
    .then(data=>setMovie(data));

  },[id])

  const addToFavorites = ()=>{

    let fav = JSON.parse(localStorage.getItem("favorites")) || [];

    fav.push(movie);

    localStorage.setItem("favorites",JSON.stringify(fav));

    alert("Movie added to favorites");

  }

  return(

    <div className="details">

      <h2>{movie.Title}</h2>

      <img src={movie.Poster} alt={movie.Title}/>

      <p><b>Plot:</b> {movie.Plot}</p>
      <p><b>Genre:</b> {movie.Genre}</p>
      <p><b>Actors:</b> {movie.Actors}</p>
      <p><b>Director:</b> {movie.Director}</p>
      <p><b>Rating:</b> {movie.imdbRating}</p>

      <button onClick={addToFavorites}>
        ❤️ Add to Favorites
      </button>

    </div>

  )

}

export default MovieDetails;