import React from "react";
import { useParams, Link } from "react-router-dom";
import movies from "../data/movies";

function MovieDetails() {
  const { id } = useParams();
  const movie = movies.find(m => m.id === parseInt(id));

  if (!movie) return <p>Movie not found.</p>;

  return (
    <div style={{textAlign:"center", padding:"20px"}}>
      <h2>{movie.title}</h2>
      <img src={movie.poster} alt={movie.title} style={{width:"300px", borderRadius:"10px"}} />
      <p>{movie.genre} | {movie.release_date}</p>
      <p>Rating: {movie.rating}</p>
      <p style={{maxWidth:"500px", margin:"10px auto"}}>{movie.description}</p>
      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default MovieDetails;
