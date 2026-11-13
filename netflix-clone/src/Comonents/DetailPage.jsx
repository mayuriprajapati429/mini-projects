import React, { use, useEffect, useState } from 'react'
import './DetailPage.css'
import { useNavigate, useParams } from 'react-router-dom'
import { Link } from 'react-router-dom';

function DetailPage() {
    const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
    const {type,id} = useParams();
    const [list,setList] = useState([]);
    const [movie,setMovie] = useState(null);
    const navigate = useNavigate();
   
    // function closeButton(){
    //     if (type === "shows") {
    //         navigate("/shows");
    //     }
    //     else if (type === "movie") {
    //         navigate("/movies");
    //     }
    //     else if (type === "popular") {
    //         navigate("/popular");
    //     }
    //     else if (type === "trending") {
    //         navigate("/trendingmovies");
    //     }
    // }    

    useEffect(()=>{
        let url;
        if (type === "movie") {
        url = `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`;
    }else if (type === "upcoming") {
    url = `https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`;
} else {
        url = `https://api.themoviedb.org/3/tv/${id}?api_key=${API_KEY}`;
    }
        fetch(url).then((res)=>res.json()).then((data)=>{
            console.log(data);
            setMovie(data);
        }
    )
    },[])
    
    function addToMyList(movie){
        setList([...list,movie]);
    }
     if(!movie){
        return(
            <div>page is loading</div>
        )
    }else{
         return (
    <>
    <div class="detail-page">

    <div class="detail-hero">

        <div class="detail-background"></div>

        <div class="detail-content">

            <div class="detail-poster">
               <svg style={{"marginTop":"32px"}} xmlns="http://www.w3.org/2000/svg" width="32px" height="32px" fill="white" class="bi bi-x-circle-fill" viewBox="0 0 16 16">
  <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293z"/>
</svg>
                <img style={{"height":"400px"}}
                    src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`}
                    alt="Movie Poster"/>
            </div>

            <div class="detail-info">

                <span class="detail-type">MOVIE</span>

                {type === 'tv' && <h1>{movie.name}</h1>}
                {type === 'movie' && <h1>{movie.title}</h1>}

                 <p class="detail-description">
                   {movie.overview}
                </p>

                <div class="detail-meta" style={{"display":"flex"}}>
                    <span>Rating:⭐ {movie.vote_average}</span>
                    <span>Total Vote:{movie.vote_count}</span>
                    <span>Start:{movie.release_date}</span>
                    <span>Ep:{movie.number_of_episodes}</span>
                    
                </div>

                <p class="detail-genres">
                    {movie.genres.map((gen)=>{
                        return(

                          <span className="genre">{gen.name}</span>
                        )
                    })}
                </p>

                <div class="detail-buttons">
                    <button class="watch-button">WATCH NOW</button>
                    <button class="list-button" onClick={()=>{addToMyList(movie)}}>+ MY LIST</button>
                </div>

            </div>

        </div>

    </div>

    <hr />

                        <h3>Production</h3>
                        <h5> Companies:</h5>
                    <div className="production-companies grey-back" style={{"display":"flex"}}>
                        {movie.production_companies.map((pr_com)=>{
                            return(
                                <span style={{"display":"inline-block"}}>{pr_com.name}</span>
                            )
                        })}
                    </div>

                        <h5> Countries:</h5>
                    <div className="production-companies grey-back" style={{"display":"flex"}}>
                        {movie.production_countries.map((pr_com)=>{
                            return(
                                <span style={{"display":"inline-block"}}>{pr_com.name}</span>
                            )
                        })}
                    </div>

</div>
    </>
  )
    }
 
}

export default DetailPage