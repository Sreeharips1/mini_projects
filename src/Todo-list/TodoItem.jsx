import React from "react";

const TodoItem = ({ task, onToggle, onDelete }) => {
  return (
    <>
      <li style={{ textDecoration: task.completed ? "line-through" : "none" }}>
        <input type="checkbox" checked={task.completed} onChange={onToggle} />
        {task.text}
        <button onClick={onDelete} style={{ marginLeft: "10px", color: "red" }}>
          DEL
        </button>
      </li>
    </>
  );
};

export default TodoItem;
