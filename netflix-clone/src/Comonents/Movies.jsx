import React, { useEffect, useState } from "react";
import "./Moviecard.css";
import { Link } from "react-router-dom";

function Shows() {
  const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
  const [movies, setMovies] = useState([]);
  const [currentIndex , setCurrentIndex] = useState(0);

  const url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;

  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        console.log(data)
        setMovies(data.results);
      });
  }, []);

  const herostyle = {'height':'73vh','width':'90vw','backgroundColor':'grey','border':'1px solid white','borderRadius':'10px'}

  if(!movies){
    return(<h1 style={{"color":"whitesmoke"}}>Data Loading</h1>)
  }
  return (
    <>
 <h1 style={{"color":"white"}}>Movies</h1>
   <div className="container-fluid" style={herostyle}>
    <div className="text-section">

    </div>
    <div className="image-section"></div>
   </div>
  
    </>
  );
}

export default Shows;
