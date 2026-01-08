import React from "react";

const Box = ({ children }) => {
  return (
    <div style={{ background: "blue", padding: "20px", color: "white" }}>
      {children}
    </div>
  );
};

export default Box;
