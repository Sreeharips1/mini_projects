import React, { useState } from "react";

const InputBox = ({ addmoods }) => {
  const [addmood, setmood] = useState("");
  const [addnote, setnote] = useState("");

  const handleinput = () => {
    if (addmood.trim() && addnote.trim()) {
      addmoods(addmood, addnote);
      setmood("");
      setnote("");
    } else {
      alert("type anything");
    }
  };
  return (
    <div className="box-container">
      <input
        type="text"
        placeholder="How are you Feeling?"
        className="input1 card"
        value={addmood}
        onChange={(e) => setmood(e.target.value)}
      />
      <textarea
        type="text"
        placeholder="Add a note..."
        className="input2 card"
        value={addnote}
        onChange={(e) => setnote(e.target.value)}
      />
      <button className="logbtn" onClick={handleinput}>
        Log Mood
      </button>
    </div>
  );
};

export default InputBox;
