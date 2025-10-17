import React, { useState } from "react";

function BMICalculator() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [status, setStatus] = useState("");
  const [color, setColor] = useState("");

  const calculateBMI = () => {
    // Validate inputs
    if (!height || !weight || height <= 0 || weight <= 0) {
      alert("Please enter valid height and weight values!");
      return;
    }

    // Convert height from cm to meters
    const heightInMeters = height / 100;

    // BMI formula
    const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(2);
    setBmi(bmiValue);

    // Determine BMI status
    if (bmiValue < 18.5) {
      setStatus("Underweight");
      setColor("blue");
    } else if (bmiValue >= 18.5 && bmiValue <= 24.9) {
      setStatus("Normal weight");
      setColor("green");
    } else if (bmiValue >= 25 && bmiValue <= 29.9) {
      setStatus("Overweight");
      setColor("orange");
    } else {
      setStatus("Obese");
      setColor("red");
    }
  };

  return (
    <div style={styles.container}>
      <h2>BMI Calculator</h2>

      <div style={styles.inputContainer}>
        <label>Height (cm): </label>
        <input
          type="number"
          value={height}
          onChange={(e) => setHeight(e.target.value)}
        />
      </div>

      <div style={styles.inputContainer}>
        <label>Weight (kg): </label>
        <input
          type="number"
          value={weight}
          onChange={(e) => setWeight(e.target.value)}
        />
      </div>

      <button onClick={calculateBMI} style={styles.button}>
        Calculate BMI
      </button>

      {bmi && (
        <div style={styles.resultContainer}>
          <h3>Your BMI: {bmi}</h3>
          <h3 style={{ color }}>{status}</h3>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial, sans-serif",
  },
  inputContainer: {
    margin: "10px",
  },
  button: {
    padding: "8px 20px",
    backgroundColor: "#007BFF",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  resultContainer: {
    marginTop: "20px",
  },
};

export default BMICalculator;

