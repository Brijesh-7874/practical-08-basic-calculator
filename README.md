# Practical 8: Practical 8: Basic Calculator using State Management & Event Handling

## 🎯 Aim / Objective
To create a basic calculator that performs arithmetic operations using React state management and event handling techniques.

---

## 💻 Source Code

### `src/App.jsx`
```jsx
import React from "react";
import Calculator from "./Calculator";

function App() {
  return <Calculator />;
}

export default App;

```

### `src/Calculator.jsx`
```jsx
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
    <div style={{ minHeight: "100vh", backgroundColor: "#f3f4f6", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", fontFamily: "sans-serif" }}>
      <div style={{ width: "100%", maxWidth: "420px", backgroundColor: "#ffffff", borderRadius: "16px", padding: "32px", boxShadow: "0 10px 25px rgba(0,0,0,0.1)" }}>
        <h1 style={{ textAlign: "center", fontSize: "24px", fontWeight: "bold", color: "#1f2937", marginBottom: "24px" }}>
          Basic Calculator
        </h1>

        <input
          type="number"
          placeholder="Enter first number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          style={{ width: "100%", padding: "12px", boxSizing: "border-box", borderRadius: "8px", border: "1px solid #d1d5db", marginBottom: "16px", fontSize: "16px" }}
        />

        <select
          value={operator}
          onChange={(e) => setOperator(e.target.value)}
          style={{ width: "100%", padding: "12px", boxSizing: "border-box", borderRadius: "8px", border: "1px solid #d1d5db", marginBottom: "16px", fontSize: "16px" }}
        >
          <option value="+">Addition (+)</option>
          <option value="-">Subtraction (-)</option>
          <option value="*">Multiplication (×)</option>
          <option value="/">Division (÷)</option>
        </select>

        <input
          type="number"
          placeholder="Enter second number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          style={{ width: "100%", padding: "12px", boxSizing: "border-box", borderRadius: "8px", border: "1px solid #d1d5db", marginBottom: "24px", fontSize: "16px" }}
        />

        <div style={{ display: "flex", gap: "12px" }}>
          <button
            onClick={calculate}
            style={{ flex: 1, borderRadius: "8px", backgroundColor: "#3b82f6", color: "#fff", padding: "12px 20px", fontWeight: "bold", border: "none", cursor: "pointer", fontSize: "16px" }}
          >
            Calculate
          </button>
          <button
            onClick={clearCalculator}
            style={{ flex: 1, borderRadius: "8px", backgroundColor: "#6b7280", color: "#fff", padding: "12px 20px", fontWeight: "bold", border: "none", cursor: "pointer", fontSize: "16px" }}
          >
            Clear
          </button>
        </div>

        {result !== "" && (
          <div style={{ marginTop: "24px", backgroundColor: "#f3f4f6", borderRadius: "8px", padding: "16px", textAlign: "center" }}>
            <p style={{ color: "#6b7280", margin: 0, fontSize: "14px" }}>Result</p>
            <p style={{ color: "#2563eb", fontSize: "28px", fontWeight: "bold", margin: "4px 0 0" }}>
              {result}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Calculator;

```

---

## 🚀 How to Run

1. Open terminal in this folder:
   ```bash
   cd "D:\React-practicals\Reacts\Practical-08-Basic-Calculator"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run Vite dev server:
   ```bash
   npm run dev
   ```
