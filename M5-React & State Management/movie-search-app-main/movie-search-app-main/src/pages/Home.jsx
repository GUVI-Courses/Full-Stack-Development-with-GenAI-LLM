import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import MovieCard from "../components/MovieCard";

function Home() {
    const apikey = "d029bc33"
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("Batman");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchMovies(movieName) {
    if (!movieName.trim()) {
      setError("Please enter a movie name.");
      setMovies([]);
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${apikey}&s=${movieName}`
      );

      const data = await response.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setMovies([]);
        setError(data.Error);
      }
    } catch (error) {
      setMovies([]);
      setError("Something went wrong. Please try again.");
    }

    setLoading(false);
  }

  useEffect(() => {
    fetchMovies("Batman");
  }, []);

  return (
    <>
      <Navbar />

      <div className="container">
        <SearchBar
          search={search}
          setSearch={setSearch}
          onSearch={() => fetchMovies(search)}
        />

        {loading && (
          <h2 className="message">
            Loading Movies...
          </h2>
        )}

        {!loading && error && (
          <h2 className="message">
            {error}
          </h2>
        )}

        {!loading && !error && (
          <div className="movie-grid">
            {movies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Home;