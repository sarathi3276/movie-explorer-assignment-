import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function MovieList() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("/api/movies")
      .then(res => res.json())
      .then(data => setMovies(data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Movies</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px"
        }}
      >
        {movies.map(movie => (
          <Link
            key={movie.id}
            to={`/movie/${movie.id}`}
            style={{ textDecoration: "none", color: "black" }}
          >
            <div
              style={{
                border: "1px solid #ccc",
                padding: "15px"
              }}
            >
              <h3>{movie.title}</h3>
              <p>{movie.tagline}</p>
              <p>{movie.vote_average}/10</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default MovieList;