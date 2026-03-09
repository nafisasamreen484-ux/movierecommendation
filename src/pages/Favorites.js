import React,{useEffect,useState} from "react";

function Favorites(){

  const [favorites,setFavorites] = useState([]);

  useEffect(()=>{

    const saved = JSON.parse(localStorage.getItem("favorites")) || [];

    setFavorites(saved);

  },[])

  return(

    <div className="favorites">

      <h2>Favorite Movies ❤️</h2>

      <div className="movie-grid">

        {favorites.map((movie)=>(

          <div key={movie.imdbID} className="movie-card">

            <img src={movie.Poster} alt={movie.Title}/>

            <h4>{movie.Title}</h4>

          </div>

        ))}

      </div>

    </div>

  )

}

export default Favorites;