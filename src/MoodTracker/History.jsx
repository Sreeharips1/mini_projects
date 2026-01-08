import React from "react";

const History = ({ moods }) => {
  console.log(moods);
  return (
    <div className="historycontainer">
      <strong>{moods.feels}:</strong>
      <span>{moods.notes}</span>
    </div>
  );
};

export default History;
