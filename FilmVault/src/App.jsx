import React, { useState } from "react";
import { movies } from "./data";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Topthree from "./Components/Topthree";
import MovieList from "./Components/MovieList";

function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);

  const topMovie = movies.reduce((best, current) =>
    current.rating > best.rating ? current : best, movies[0]
  );

  const top3 = [...movies].sort((a, b) => b.rating - a.rating).slice(0, 3);

  return (
    <>
      <Navbar />
      <Hero movie={topMovie} />
      
      <div className="top3movies">
        <div className="logo">
          <h1>Le Top 3</h1>
          <p>Les pépites du moment selon vos notes</p>
        </div>
        <div className="top3-container">
          {top3.map((item) => (
            <Topthree movie={item} key={item.id} />
          ))}
        </div>
      </div>

      <MovieList movies={movies} onSelect={setSelectedMovie} />

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </>
  );
}

export default App;