import React from "react";

const LightToggle = ({ togglelight }) => {
  return (
    <div>
      <button onClick={togglelight}>Toggle light</button>
    </div>
  );
};

export default LightToggle;
