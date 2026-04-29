function MovieCard({ movie, onSelect }) {
return(
    
    <div
    className='movie-card'
    onClick={()=>onSelect(movie)}>
    <img src={movie.image} alt={movie.title} />
    <h3>{movie.title}</h3>
    <p>{movie.genre}</p>
    <p>
        {"⭐".repeat(movie.rating)}
        {"☆".repeat(5 - movie.rating)} 
    </p>
    </div>
)
}
export default MovieCard