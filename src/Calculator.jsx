import React, { useState } from "react";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");
  const [operator, setOperator] = useState("+");

  const calculate = () => {
    const a = Number(num1);
    const b = Number(num2);

    if (num1 === "" || num2 === "") {
      setResult("Please enter both numbers");
      return;
    }

    let answer;
    switch (operator) {
      case "+":
        answer = a + b;
        break;
      case "-":
        answer = a - b;
        break;
      case "*":
        answer = a * b;
        break;
      case "/":
        if (b === 0) {
          setResult("Cannot divide by zero");
          return;
        }
        answer = a / b;
        break;
      default:
        answer = 0;
    }

    setResult(answer);
  };

  const clearCalculator = () => {
    setNum1("");
    setNum2("");
    setResult("");
    setOperator("+");
  };

  return (
    <div className="calc-card">
      <div className="calc-header">
        <span className="calc-badge">Practical 08</span>
        <h2>Basic Calculator</h2>
      </div>

      <div className="form-field">
        <label>First Number</label>
        <input
          type="number"
          placeholder="e.g. 10"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          className="calc-input"
        />
      </div>

      <div className="form-field">
        <label>Operation</label>
        <select
          value={operator}
          onChange={(e) => setOperator(e.target.value)}
          className="calc-select"
        >
          <option value="+">Addition (+)</option>
          <option value="-">Subtraction (-)</option>
          <option value="*">Multiplication (×)</option>
          <option value="/">Division (÷)</option>
        </select>
      </div>

      <div className="form-field">
        <label>Second Number</label>
        <input
          type="number"
          placeholder="e.g. 5"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          className="calc-input"
        />
      </div>

      <div className="calc-actions">
        <button onClick={calculate} className="calc-btn btn-primary">
          Calculate
        </button>
        <button onClick={clearCalculator} className="calc-btn btn-secondary">
          Clear
        </button>
      </div>

      {result !== "" && (
        <div className="calc-result-box">
          <span className="result-label">Calculated Result</span>
          <div className="result-value">{result}</div>
        </div>
      )}
    </div>
  );
}

export default Calculator;
