import React, { useEffect, useState } from "react";
import "./Moviecard.css";
import { Link } from "react-router-dom";

function TrendingMovies() {
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
  const [movies, setMovies] = useState([]);

const url = `https://api.themoviedb.org/3/trending/movie/day?api_key=${API_KEY}`;

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.results);
        console.log(data.results)
      }).catch((err)=>{console.log(err)})
  }, []);
  return (
    <>
 
   <div className="movies-container">
  {movies.map((sepmovie) => {
    return (
     <div className="main-movie-card">
  <img
    src={`https://image.tmdb.org/t/p/w500${sepmovie.poster_path}`}
    alt={sepmovie.name}
  />

  <h2 style={{"color":"white"}}>{sepmovie.title}</h2>

 <div className="button-contain">
 <Link className="watchbutton" to={`/detailpage/trending/${sepmovie.media_type}/${sepmovie.id}`}>
    WATCH NOW
</Link> 
 </div>
 
</div>
    );
  })}
</div>
  
    </>
  );
}

export default TrendingMovies;
