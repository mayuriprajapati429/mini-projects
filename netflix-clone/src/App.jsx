import { useState } from "react";
import "./index.css";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./Comonents/Layout";
// import Navbar from "./Comonents/Navbar";
import DetailPage from "./Comonents/DetailPage";
import Login from "./Comonents/Login";
import Shows from "./Comonents/Shows";
import Movies from "./Comonents/Movies";
import Upcoming from "./Comonents/Upcoming";
import Mylist from "./Comonents/Mylist";
import TrendingMovies from "./Comonents/TrendingMovies";
import TrendingShows from "./Comonents/TrendingShows";

function App() {
  // const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Movies />} />
            <Route path="movies" element={<Movies />} />
            <Route path="detailpage/:type/:id" element={<DetailPage />} />
            <Route
              path="detailpage/:source/:type/:id"
              element={<DetailPage />}
            />
            <Route path="login" element={<Login />} />
            {/* <Route path="herosection" element={<HeroSection />} /> */}
            <Route path="shows" element={<Shows />} />
            <Route path="trendingmovies" element={<TrendingMovies />} />
            <Route path="trendingshows" element={<TrendingShows />} />
            <Route path="upcoming" element={<Upcoming />} />
            <Route path="mylist" element={<Mylist />} />
            <Route />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
