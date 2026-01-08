import React, { useState } from "react";

const Counter = () => {
  const [count, setcount] = useState(0);

  //   const counter = () => {
  //     setcount(count + 1);
  //   };
  return (
    <div>
      <h1>counter app</h1>
      <h2>you clicked {count} times</h2>
      {/* <button onClick={counter}>click here</button> */}
      <button onClick={() => setcount(count + 1)}>click here</button>
    </div>
  );
};

export default Counter;
