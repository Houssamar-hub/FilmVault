function Topthree({ movie }) {
  return (
    <div className="movie-card">
      <img src={movie.image} alt={movie.title} />
      <h3>{movie.title}</h3>
      <p className="genre">{movie.genre.toUpperCase()}</p>
      <p className="rating">
        {"⭐".repeat(movie.rating)}
        {"☆".repeat(5 - movie.rating)}
      </p>
    </div>
  );
}
export default Topthree
