import { useState } from "react";
import "./App.css";   // ✅ import the css
import Title from "./Title";
import Input from "./Input";
import Button from "./Button";

function App() {
  const [age, setAge] = useState("");
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);

  const calculateBMI = () => {
    if (height > 0 && weight > 0) {
      const heightInMeters = height / 100;
      const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);
      setBmi(bmiValue);
    } else {
      setBmi("Invalid input");
    }
  };

  return (
    <div className="bmi-container">
      <div className="bmi-card">
        <Title />

        <div className="bmi-form">
          <Input
            age={age}
            height={height}
            weight={weight}
            setAge={setAge}
            setHeight={setHeight}
            setWeight={setWeight}
          />
          <Button calculateBMI={calculateBMI} />
        </div>

        {bmi && (
          <div className="bmi-result">
            <h3>Your BMI: {bmi}</h3>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
