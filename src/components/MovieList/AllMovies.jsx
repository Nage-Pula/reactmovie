// src/pages/Movies.jsx
import React from 'react';
import MovieList from './MovieList'; // adjust path if needed
import Fire from "../../assets/fire.png";
import Star from "../../assets/glowing-star.png";
import Party from "../../assets/partying-face.png";


const Movies = () => {
  return (
        <div>
          <MovieList type="popular" title="Popular" emoji={Fire} />
          <MovieList type="top_rated" title="Top Rated" emoji={Star} />
          <MovieList type="upcoming" title="Upcoming" emoji={Party} />
        </div>
  );
};

export default Movies;
