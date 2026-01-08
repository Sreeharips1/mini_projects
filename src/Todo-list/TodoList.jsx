import React from "react";
import TodoItem from "./TodoItem";

const TodoList = ({ tasks, toggletick, deletetask }) => {
  return (
    <div>
      <h2>tasks added:</h2>
      <ul>
        {tasks.map((task, index) => {
          return (
            <TodoItem
              key={index}
              task={task}
              onToggle={() => toggletick(index)}
              onDelete={() => deletetask(index)}
            />
          );
        })}
      </ul>
    </div>
  );
};

export default TodoList;
