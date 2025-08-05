import React from 'react'
import { Route, Routes } from 'react-router-dom';


import Fire from "./assets/fire.png";
import Star from "./assets/glowing-star.png";
import Party from "./assets/partying-face.png";
import './App.css'
import Navbar from './components/Navbar/Navbar'
import MovieList from './components/MovieList/MovieList'
import SingleMovie from './components/MovieList/SingleMovie'
import AllMovies from './components/MovieList/AllMovies'


const App = () => {
  return (
    <div className='app'>
     <Navbar />
      <main>
        <Routes>
          <Route path="/all" element={<AllMovies/>} />
          <Route path="/popular" element={<MovieList type="popular" title="Popular" emoji={Fire} />} />
          <Route path="/top-rated" element={<MovieList type="top_rated" title="Top Rated" emoji={Star} />} />
          <Route path="/upcoming" element={<MovieList type="upcoming" title="Upcoming" emoji={Party} />} />
          <Route path="/movie/:movieid" element={<SingleMovie />} />
          <Route path="*" element={<h1>404 Not Found</h1>} />
        </Routes>
        {/* <MovieList type="popular" title="Popular" emoji={Fire} />
        <MovieList type="top_rated" title="Top Rated" emoji={Star} />
        <MovieList type="upcoming" title="Upcoming" emoji={Party} />   */}
      </main>
    </div>
  )
}

export default App


