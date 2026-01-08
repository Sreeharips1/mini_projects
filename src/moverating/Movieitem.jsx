import React from "react";
import Stars from "./Stars";

const Movieitem = ({ movie, ondelete }) => {
  return (
    <div>
      <li>
        <span>NAME: {movie.name}</span>

        <span>RATE: {movie.rating}</span>
        <Stars rating={movie.rating} />
        <button className="dell" onClick={ondelete}>
          DELL
        </button>
      </li>
    </div>
  );
};

export default Movieitem;
