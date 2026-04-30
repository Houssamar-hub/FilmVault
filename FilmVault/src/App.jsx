import React, { useState , useEffect } from "react";
import { movies } from "./data";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Topthree from "./Components/Topthree";
import MovieList from "./Components/MovieList";
import MovieModal from "./Components/MovieModal";
import AddMovieModal from "./Components/AddEditeMovies";

function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [showModal, setShowModal] = useState(false);
  
  // Charger les films depuis localStorage ou utiliser les données initiales
  const [allMovies, setAllMovies] = useState(() => {
    const saved = localStorage.getItem("movies");
    return saved ? JSON.parse(saved) : movies;
  });

  // Sauvegarder dans localStorage à chaque changement
  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(allMovies));
  }, [allMovies]);

  // Calculer le meilleur film à partir de allMovies (pas movies)
  const topMovie = allMovies.reduce(
    (best, current) => (current.rating > best.rating ? current : best),
    allMovies[0],
  );

  // Ajouter un film
  const handleAddMovie = (newMovie) => {
    setAllMovies((prev) => [...prev, newMovie]);
  };

  // Top 3 à partir de allMovies
  const top3 = [...allMovies].sort((a, b) => b.rating - a.rating).slice(0, 3);

  return (
    <>
      <Navbar onAddCLick={() => setShowModal2(true)} />
      {showModal && (
        <AddMovieModal
          onClose={() => setShowModal(false)}
          onAdd={handleAddMovie}
        />
      )}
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

      <MovieList movies={allMovies} onSelect={setSelectedMovie} />

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </>
  );
}

export default App;