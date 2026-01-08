import React from "react";
import Movieitem from "./Movieitem";

const MovieList = ({ movie, deletemovie }) => {
  return (
    <>
      <ul>
        {movie.map((movie, index) => {
          return (
            <Movieitem
              key={index}
              movie={movie}
              ondelete={() => deletemovie(index)}
            />
          );
        })}
      </ul>
    </>
  );
};

export default MovieList;
