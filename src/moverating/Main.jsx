import React, { useState } from "react";
import MovieForm from "./MovieForm";
import MovieList from "./MovieList";
import Avrg from "./Avrg";
import "../styles/styles.css";

const Main = () => {
  const [movies, setmovie] = useState([]);

  const addmovie = (movie, rate) => {
    const newmovie = { name: movie, rating: Number(rate) };
    setmovie([...movies, newmovie]);
  };

  const deletemovie = (index) => {
    const updatedmovies = movies.filter((_, i) => i !== index);
    setmovie(updatedmovies);
  };

  return (
    <div className="mainbox">
      <MovieForm addmovie={addmovie} />
      <MovieList movie={movies} deletemovie={deletemovie} />
      <Avrg movie={movies} />
    </div>
  );
};

export default Main;
