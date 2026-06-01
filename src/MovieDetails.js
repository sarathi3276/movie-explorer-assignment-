import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function MovieDetails(props) {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`/api/movies/${props.match.params.id}`)
      .then(res => res.json())
      .then(data => setMovie(data));
  }, [props.match.params.id]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <Link to="/">← Back</Link>

      <h1>{movie.title}</h1>

      <pre>
        {JSON.stringify(movie, null, 2)}
      </pre>
    </div>
  );
}

export default MovieDetails;