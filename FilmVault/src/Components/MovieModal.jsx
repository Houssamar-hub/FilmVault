function MovieModal({ movie, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <img src={movie.image} alt={movie.title} />
        <h2>{movie.title}</h2>
        <p>{movie.genre}</p>
        <p>{"⭐".repeat(movie.rating)}</p>
        <p>{movie.description}</p>
      </div>
    </div>
  );
}

export default MovieModal;