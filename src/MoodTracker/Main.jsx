import React, { useState } from "react";
import Header from "./Header";
import InputBox from "./InputBox";
import Moodhistory from "./Moodhistory";
import "../styles/styles.css";

const Main = () => {
  const [moods, setmoods] = useState([]);

  const addmoods = (feels, notes) => {
    const newmoods = { feels: feels, notes: notes };
    setmoods([...moods, newmoods]);
  };

  return (
    <div className="Moodcontainer">
      <Header />
      <InputBox addmoods={addmoods} />
      <Moodhistory moods={moods} />
    </div>
  );
};

export default Main;
