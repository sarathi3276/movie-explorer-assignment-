import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    async function getData() {
      const response = await fetch("/api/movies");
      const payload = await response.json();
      setMovies(payload);
    }

    getData();
  }, []);

  if (selectedMovie) {
    return (
      <div className="details-container">
        <button
          className="back-btn"
          onClick={() => setSelectedMovie(null)}
        >
          ← Back to Movies
        </button>

        <h1>{selectedMovie.title}</h1>

        <p>
          <strong>Original Title:</strong>{" "}
          {selectedMovie.original_title}
        </p>

        <p>
          <strong>Tagline:</strong>{" "}
          {selectedMovie.tagline}
        </p>

        <p>
          <strong>Overview:</strong>{" "}
          {selectedMovie.overview}
        </p>

        <p>
          <strong>Release Date:</strong>{" "}
          {selectedMovie.release_date}
        </p>

        <p>
          <strong>Runtime:</strong>{" "}
          {selectedMovie.runtime} minutes
        </p>

        <p>
          <strong>Status:</strong>{" "}
          {selectedMovie.status}
        </p>

        <p>
          <strong>Vote Average:</strong>{" "}
          {selectedMovie.vote_average}/10
        </p>

        <p>
          <strong>Vote Count:</strong>{" "}
          {selectedMovie.vote_count}
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1> Movie Explorer</h1>

      <div className="movies-grid">
        {movies.map(movie => (
          <div
            key={movie.id}
            className="movie-card"
            onClick={() => setSelectedMovie(movie)}
          >
            <h3>{movie.title}</h3>

            <p>{movie.tagline}</p>

            <p>
              <strong> Rating:</strong>{" "}
              {movie.vote_average}/10
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;