import React, { useState } from "react";
import MovieCard from "./MovieCard";

function MovieList({ movies, onSelect }) {
  const [genreFilter, setGenreFilter] = useState("All");
  const [ratingFilter, setRatingFilter] = useState(0);

  const filteredMovies = movies.filter((movie) => {
    return (
      (genreFilter === "All" || movie.genre === genreFilter) &&
      movie.rating >= ratingFilter
    );
  });

  return (
    <>
      <div className="filter-wrapper">

       
        <div className="filter-header">
          <div>
            <h2 className="filter-catalogue-title">Catalogue complet</h2>
            <p className="filter-catalogue-subtitle">
              Parcourez votre collection personnelle
            </p>
          </div>
        </div>

        <div className="filters">
          <select
            value={genreFilter}
            onChange={(e) => setGenreFilter(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Action">Action</option>
            <option value="Drama">Drama</option>
            <option value="Sci-Fi">Sci-Fi</option>
            <option value="Animation">Animation</option>
          </select>

          <select
            value={ratingFilter}
            onChange={(e) => setRatingFilter(Number(e.target.value))}
          >
            <option value="0">All Ratings</option>
            <option value="3">⭐ 3+</option>
            <option value="4">⭐ 4+</option>
            <option value="5">⭐ 5</option>
          </select>
        </div>

      </div>

      <div className="movies-grid">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onSelect={onSelect} />
        ))}
      </div>
    </>
  );
}

export default MovieList;