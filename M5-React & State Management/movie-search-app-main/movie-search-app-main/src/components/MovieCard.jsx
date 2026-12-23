import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  const poster =
    movie.Poster !== "N/A"
      ? movie.Poster
      : "https://via.placeholder.com/300x450?text=No+Image";

  return (
    <div className="movie-card">
      <img
        src={poster}
        alt={movie.Title}
      />

      <div className="movie-info">
        <h2>{movie.Title}</h2>

        <p>
          <strong>Year:</strong> {movie.Year}
        </p>

        <p>
          <strong>Type:</strong> {movie.Type}
        </p>

        <Link
          to={`/movie/${movie.imdbID}`}
          className="details-btn"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default MovieCard;