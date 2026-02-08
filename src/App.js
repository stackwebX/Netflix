// import React from "react";
// import { useState,useEffect } from "react";
// import "./App.css"

// function App() {

// // declaring useState
// const[input,setInput]=useState("")
// const[movies,setMovies]=useState([])

// // fetching movies from API
// async function fetchApi(){
//   const fetchMovie = await fetch(`http://www.omdbapi.com/?s=${input}&apikey=dccc2313`)
//   const result = await fetchMovie.json()
//   setMovies(result.Search || [])
// }

// useEffect(()=>{
//   if(input.trim()==""){
//     setMovies([]);
//     return;
//   }
//   fetchApi()
// },[input])

//   return (
//     <>
//       <header className="header">Movie Website</header>
//       <div className="search-box">
//          <span >Search</span> 
//          <input type="text" placeholder="Type any movie name..." onChange={(e)=>{setInput(e.target.value)}}></input>
//       </div>
//       <div className="movies">
//       {movies.map((val,index)=>{
//          return(
//            <>
//            <h1 key={index}>{val.Title}</h1>
//            </>

//          )
//       })}
//       </div>
//     </>
//   );
// }

// export default App;

// Net flix desing by Chat
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [movies, setMovies] = useState([]);
  const [defaultMovies,setDefaultMovies]=useState([])

  // Function for Default movies in UI:
  useEffect(()=>{
     async function defaultMovies(){
    const res= await fetch (`https://www.omdbapi.com/?s=avengers&apikey=dccc2313`)
    const data=await res.json()
    setDefaultMovies(data.Search||[])
  }
  defaultMovies()
  },[])
  // Function to fetch Movies when API Calls
  async function fetchApi() {
    const fetchMovie = await fetch(
      `https://www.omdbapi.com/?s=${input}&apikey=dccc2313`
    );
    const result = await fetchMovie.json();
    setMovies(result.Search || []);
  }

  useEffect(() => {
    if (input.trim() === "") {
      setMovies([]);
      return;
    }
    fetchApi();
  }, [input]);

  //decides which to show
  const displayMovies = input.trim() ? movies : defaultMovies;

  return (
    <>
      <header className="header">Movie Website</header>
      <div className="search-box">
        <input
          type="text"
          placeholder="Type any movie name..."
          onChange={(e) => setInput(e.target.value)}
          value={input}
        />
      </div>
      {/* Movies Displayed default */}
     <div>
      {displayMovies.map((defaultMovie,ix)=>{
        return(
           <>
           <img src={
                defaultMovie.Poster !== "N/A"
                  ? defaultMovie.Poster
                  : "https://via.placeholder.com/300x450?text=No+Image"
              }
              alt={defaultMovie.Title}></img>
           </>

        )

      })}
    {/* Movies shwon in UI after the search */}
     </div>
      <div className="movies-grid">
        {movies.map((movie, index) => (
          <div className="movie-card" key={index}>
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
         {/* Sliding Movie poster Front  */}
      <div className="row">
       {movies.map((movie)=>{
           return(
           <img src={movie.Poster}
           alt={movie.name}
           className="row-poster"></img>

           )

       })}


      </div>
    </>
  );
}

export default App;
