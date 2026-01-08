import React, { useState } from "react";

const Avrg = ({ movie }) => {
  if (movie.length === 0) {
    return <h2>GIVE MOVIE & RATING</h2>;
  }

  console.log(movie);

  const total = movie.reduce(function (sum, movieRte) {
    return sum + movieRte.rating;
  }, 0);
  console.log(total);
  const avrg = (total / movie.length).toFixed(2);
  console.log(avrg);

  return (
    <>
      <h2 className={avrg === 0 ? "hidden" : ""}>AVARAGE OF RATING :{avrg}</h2>
    </>
  );
};

export default Avrg;
