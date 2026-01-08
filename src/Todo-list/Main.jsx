import React, { useState } from "react";
import TodoForm from "./TodoForm";

import TodoList from "./TodoList";

const Main = () => {
  const [tasks, settask] = useState([]);

  //add task from user

  const addtask = (task) => {
    const newtask = { text: task, completed: false };
    settask([...tasks, newtask]);
  };

  //toggle property

  const toggletick = (index) => {
    const updatedtasks = [...tasks];
    updatedtasks[index].completed = !updatedtasks[index].completed;
    settask(updatedtasks);
  };

  //del

  const deletetask = (index) => {
    const updatedtask = tasks.filter((_, i) => i !== index);
    settask(updatedtask);
  };
  return (
    <div>
      <h1>To-Do List</h1>
      <TodoForm addtask={addtask} />

      <TodoList tasks={tasks} deletetask={deletetask} toggletick={toggletick} />
    </div>
  );
};

export default Main;
