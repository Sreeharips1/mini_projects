import React from "react";

const Stars = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span
        key={i}
        style={{ color: i <= rating ? "gold" : "grey", fontSize: "45px" }}
      >
        ★
      </span>
    );
  }
  return <div>{stars}</div>;
};

export default Stars;
