import React, { useEffect, useState } from "react";
import "./App.css";

const DEFAULT_KEYWORDS = [
  "avengers",
  "spiderman",
  "batman",
  "mr bean",
  "iron man",
];

function App() {
  const [input, setInput] = useState("");
  const [movies, setMovies] = useState([]);
  const [defaultMovies, setDefaultMovies] = useState([]);

useEffect(() => {
  async function fetchDefaultMovies() {
    try {
      const responses = await Promise.all(
        DEFAULT_KEYWORDS.map((key) =>
          fetch(
            `https://www.omdbapi.com/?s=${key}&apikey=dccc2313`
          ).then((res) => res.json())
        )
      );

      // ✅ TAKE ONLY 2 MOVIES FROM EACH KEYWORD
      const mixedMovies = responses.flatMap((data) =>
        (data.Search || []).slice(0, 2)
      );

      // ✅ REMOVE DUPLICATES
      const uniqueMovies = Array.from(
        new Map(mixedMovies.map((m) => [m.imdbID, m])).values()
      );

      setDefaultMovies(uniqueMovies);
    } catch (error) {
      console.error(error);
    }
  }

  fetchDefaultMovies();
}, []);


  // 🔍 Search movies
  useEffect(() => {
    if (input.trim() === "") {
      setMovies([]);
      return;
    }

    async function fetchSearchMovies() {
      const res = await fetch(
        `https://www.omdbapi.com/?s=${input}&apikey=dccc2313`
      );
      const data = await res.json();
      setMovies(data.Search || []);
    }

    fetchSearchMovies();
  }, [input]);

  // 🎯 Decide what to show
  const displayMovies = input.trim() ? movies : defaultMovies;

  return (
    <>
      <header className="header">MovieFlix</header>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search movies..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
      </div>

      <h2 className="section-title">
        {input ? "Search Results" : "Trending Now"}
      </h2>

      {/* 🎬 SLIDER */}
      <div className="row">
        {displayMovies.map((movie) => (
          <div className="row-item" key={movie.imdbID}>
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/300x450?text=No+Image"
              }
              alt={movie.Title}
              className="row-poster"
            />
            <p className="row-title">{movie.Title}</p>
          </div>
        ))}
      </div>

      {/* 🎥 GRID */}
      <div className="movies-grid">
        {displayMovies.map((movie) => (
          <div className="movie-card" key={movie.imdbID}>
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/300x450?text=No+Image"
              }
              alt={movie.Title}
            />
            <div className="movie-info">
              <h3>{movie.Title}</h3>
              <p>{movie.Year}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
