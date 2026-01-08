import React from "react";
import Button from "./Button";

const ButtonPannel = ({ onButtonClick }) => {
  const numbtns = [
    "7",
    "8",
    "9",
    "/",
    "4",
    "5",
    "6",
    "*",
    "1",
    "2",
    "3",
    "-",
    "0",
    "C",
    "=",
    "+",
    "%",
    ".",
    "⌫",
  ];
  return (
    <div className="button-container">
      {numbtns.map((btns, index) => {
        return <Button key={index} value={btns} onClick={onButtonClick} />;
      })}
    </div>
  );
};

export default ButtonPannel;
