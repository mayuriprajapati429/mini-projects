import React from 'react'
import {Link} from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
   <>
   <nav className="navbar">

    <div className="navbar-logo">
        NETFLIX
    </div>

    <div className="navbar-links">


        <Link to="/movies">Movies</Link>

        <Link to="/shows">TV Shows</Link>

        <Link to="/trendingmovies">Trending Movies</Link>

        <Link to="/trendingshows">Trending Shows</Link>

        <Link to="/upcoming">Upcoming</Link>

        <Link to="/mylist">My List</Link>

    </div>

    <div style={{"display":"flex","flexDirection":"row"}} className="navbar-right">

        <div className="search-box">
            <input
                type="text"
                placeholder="Search movies..."
            />
        </div>

        <Link to="/login" className="signin-btn">
            Sign In
        </Link>

    </div>

</nav>
   </>
  )
}

export default Navbar