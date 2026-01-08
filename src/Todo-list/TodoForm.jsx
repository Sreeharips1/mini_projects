import React, { useState } from "react";

const TodoForm = ({ addtask }) => {
  const [input, setinput] = useState("");

  //handletext

  const handletext = () => {
    if (input.trim()) {
      addtask(input);
      setinput("");
    }
  };

  return (
    <div>
      <input
        type="text"
        placeholder="ENTER TASKS"
        value={input}
        onChange={(e) => setinput(e.target.value)}
      />
      <button onClick={handletext}>ADD</button>
    </div>
  );
};

export default TodoForm;
