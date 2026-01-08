import React from "react";
import History from "./History";

const Moodhistory = ({ moods }) => {
  return (
    <div>
      <h3>Mood History</h3>
      <div className="historybox">
        {moods.map((moods, index) => (
          <History key={index} moods={moods} />
        ))}
      </div>
    </div>
  );
};

export default Moodhistory;
