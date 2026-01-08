import React, { useEffect } from "react";

const PageLoads = () => {
  useEffect(() => {
    console.log("pageloads");
  }, []);

  return (
    <div>
      <h2>hallo</h2>
    </div>
  );
};

export default PageLoads;
