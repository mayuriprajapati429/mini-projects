import React, { useEffect, useState } from "react";
import "./Moviecard.css";
import { Link } from "react-router-dom";

function Shows() {
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
  const [movies, setMovies] = useState([]);

  // const url = `https://api.themoviedb.org/3/movie/popular=${API_KEY}`;
  const url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        console.log(data)
        setMovies(data.results);
      });
  }, []);

  if(!movies){
    return(<h1 style={{"color":"whitesmoke"}}>Data Loading</h1>)
  }
  return (
    <>
 <h1 style={{"color":"white"}}>Movies</h1>
   <div className="movies-container">
  {movies.map((sepmovie) => {
    return (
     <div class="card" style="width:50rem;">
  <div class="card-body">
    <img src="..." class="card-img" alt="..."/>
    <h5 class="mt-2 mb-0">Image within the body</h5>
    <p class="card-text fg-2">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <small class="fg-3">Last updated 3 mins ago</small>
  </div>
</div>
    );
  })}
</div>
  
    </>
  );
}

export default Shows;
