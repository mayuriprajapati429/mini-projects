import React from 'react'
import { useState , useEffect} from 'react';
import { Link } from 'react-router-dom';

function Upcoming() {
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
  const [movies, setMovies] = useState([]);

  const url = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}`;

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.results);
        console.log(data.results)
      });
  }, []);
  return (
    <>
 
   <div className="movies-container">
  {movies.map((sepmovie) => {
    const movietitle = sepmovie.title || sepmovie.name
    return (
     <div className="main-movie-card">
  <img
    src={`https://image.tmdb.org/t/p/w500${sepmovie.poster_path}`}
    alt={sepmovie.name}
  />



  <h2 style={{"color":"white"}}>{movietitle}</h2>

 <div className="button-contain">
    <Link className="watchbutton" to={`/detailpage/upcoming/${sepmovie.id}`}>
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

export default Upcoming