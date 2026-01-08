import React, { useState } from "react";

const MovieForm = ({ addmovie }) => {
  const [movieadd, setmovieadd] = useState("");
  const [rate, setrate] = useState("");

  const handleadd = () => {
    const rates = Number(rate);
    if (rates >= 0 && rates <= 5) {
      if (movieadd.trim() && rate.trim()) {
        addmovie(movieadd, rate);
        setmovieadd("");
        setrate("");
      } else {
        return alert("error");
      }
    } else {
      return alert("error:: rating must be b/w 0 to 5");
    }
  };

  return (
    <div className="formbox">
      <div className="inputname">
        <div className="circle"></div>
        <input
          type="text"
          placeholder="enter movie name"
          value={movieadd}
          onChange={(e) => setmovieadd(e.target.value)}
        />
      </div>
      <div className="ratebox">
        <input
          type="number"
          placeholder="rate:"
          value={rate}
          onChange={(e) => setrate(e.target.value)}
        />
      </div>
      <button className="addbtn" onClick={handleadd}>
        ADD
      </button>
    </div>
  );
};

export default MovieForm;
