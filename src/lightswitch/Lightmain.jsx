import React, { useState } from "react";
import LightToggle from "./LightToggle";

const Lightmain = () => {
  const [ison, setlight] = useState(false);

  const togglelight = () => {
    setlight((prev) => !prev);
  };
  return (
    <div>
      <h2>Light is {ison ? "ON" : "OFF"}</h2>
      <LightToggle togglelight={togglelight} />
    </div>
  );
};

export default Lightmain;
