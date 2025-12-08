import "./Sunglass.css";
import {
  add,
  multiply,
  divideFirstNumberBySecondNumber as divide,
} from "../../Utils/calculate";

const Sunglass = () => {
  const first = 45;
  const second = 63;
  const sum = add(first, second);
  const mult = multiply(first, second);
  const division = divide(first, second);

  return (
    <div>
      <h1> Sum = {sum}</h1>
      <h1>Multiply = {mult}</h1>
      <h1>Division={division}</h1>
    </div>
  );
};

export default Sunglass;
