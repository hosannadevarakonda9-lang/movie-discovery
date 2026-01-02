import React, { useState } from "react";
import moviesData from "../data/movies";
import MovieList from "../components/MovieList";
import SearchBar from "../components/SearchBar";

function Home() {
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");

  const genres = ["All", "Action", "Romance", "Sci-Fi"];

  const filteredMovies = moviesData.filter(movie => {
    return (
      movie.title.toLowerCase().includes(search.toLowerCase()) &&
      (genre === "All" || movie.genre === genre)
    );
  });

  return (
    <div>
      <SearchBar search={search} setSearch={setSearch} />
      <div style={{textAlign:"center", marginBottom:"10px"}}>
        {genres.map(g => (
          <button
            key={g}
            onClick={() => setGenre(g)}
            style={{
              margin:"5px",
              padding:"5px 10px",
              background: genre === g ? "#222" : "#eee",
              color: genre === g ? "#fff" : "#000",
              border:"none",
              borderRadius:"5px",
              cursor:"pointer"
            }}
          >
            {g}
          </button>
        ))}
      </div>
      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default Home;
