const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <img
        className="movie-poster"
        src={movie.poster}
        alt={movie.title}
        onError={(e) => {
          e.target.src = "https://via.placeholder.com/175x250?text=No+Image";
        }}
      />
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-genres">{movie.genres.join(", ")}</p>
        <div className="movie-meta">
          <span className="movie-rating">{movie.rating} / 10</span>
          <span className="movie-year">{movie.year}</span>
          <span className="movie-duration">{movie.duration}</span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
