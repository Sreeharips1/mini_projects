import React, { useEffect, useState } from "react";

const Secondexmaple = () => {
  const [count, setcount] = useState(0);

  useEffect(() => {
    console.log("count changed", count);
  }, [count]);
  return (
    <div>
      <h1>count increce</h1>
      <h2>clicked {count} times</h2>
      <button onClick={() => setcount(count + 1)}>click here</button>
    </div>
  );
};

export default Secondexmaple;
