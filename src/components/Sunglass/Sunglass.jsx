import React from "react";
import "./Sunglass.css";
import Watch from "../Watch/Watch";
import { add, multiply } from "../../Utils/calculate";

const Sunglass = () => {
  const first = 45;
  const second = 63;
  const sum = add(first, second);
  const mult = multiply(first, second);

  return (
    <div>
      <h1> Sum = {sum}</h1>
      <h1>Multiply = {mult}</h1>
      <Watch></Watch>
    </div>
  );
};

export default Sunglass;
