import React, { useState } from "react";
import "../../src/styles/styles.css";
import Display from "./Display";
import ButtonPannel from "./ButtonPannel";

const Calculator = () => {
  const [input, setinput] = useState("");

  const handleclick = (value) => {
    if (value === "C") {
      setinput("");
    } else if (value === "=") {
      try {
        setinput(eval(input).toString());
      } catch (error) {
        setinput("error!");
      }
    } else if (value === "%") {
      setinput((prev) => parseFloat(prev / 100).toString());
    } else if (value === "⌫") {
      setinput((prev) => prev.slice(0, prev.length - 1));
    } else {
      setinput((prev) => prev + value);
    }
  };

  return (
    <>
      <div>
        <h2 className="header">calculator app </h2>
        <div className="container">
          <Display value={input || 0} />
          <ButtonPannel onButtonClick={handleclick} />
        </div>
      </div>
    </>
  );
};

export default Calculator;
