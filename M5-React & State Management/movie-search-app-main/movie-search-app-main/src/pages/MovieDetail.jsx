import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function MovieDetails() {
    const apikey = "d029bc33"
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchMovieDetails() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=${apikey}&i=${id}`
        );

        const data = await response.json();

        if (data.Response === "True") {
          setMovie(data);
        } else {
          setError(data.Error);
        }
      } catch (error) {
        setError("Unable to load movie details.");
      }

      setLoading(false);
    }

    fetchMovieDetails();
  }, [id]);

  if (loading) {
    return <h2 className="message">Loading Movie...</h2>;
  }

  if (error) {
    return <h2 className="message">{error}</h2>;
  }

  return (
    <div className="container">
      <Link to="/" className="back-btn">
        ← Back to Home
      </Link>

      <div className="movie-details">
        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/300x450?text=No+Image"
          }
          alt={movie.Title}
        />

        <div className="details">
          <h1>{movie.Title}</h1>

          <p>
            <strong>Year:</strong> {movie.Year}
          </p>

          <p>
            <strong>Rated:</strong> {movie.Rated}
          </p>

          <p>
            <strong>Runtime:</strong> {movie.Runtime}
          </p>

          <p>
            <strong>Genre:</strong> {movie.Genre}
          </p>

          <p>
            <strong>Director:</strong> {movie.Director}
          </p>

          <p>
            <strong>Writer:</strong> {movie.Writer}
          </p>

          <p>
            <strong>Actors:</strong> {movie.Actors}
          </p>

          <p>
            <strong>Language:</strong> {movie.Language}
          </p>

          <p>
            <strong>Country:</strong> {movie.Country}
          </p>

          <p>
            <strong>IMDb Rating:</strong> ⭐ {movie.imdbRating}
          </p>

          <p>
            <strong>Box Office:</strong> {movie.BoxOffice}
          </p>

          <h3>Plot</h3>

          <p>{movie.Plot}</p>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;