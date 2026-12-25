import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { add, subtract, multiply, divide, reset } from "./features/calc/calcSlice";

export default function App() {
  const value = useSelector((state) => state.calc.value);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState(2);

  const btnBase = {
    padding: "10px 14px",
    borderRadius: "10px",
    border: "2px solid #111111",
    fontWeight: 700,
    cursor: "pointer",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#111111",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "24px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "460px",
          backgroundColor: "#ffffff",
          color: "#111111",
          borderRadius: "16px",
          border: "3px solid #ff4d8d",
          padding: "24px",
          boxShadow: "0 12px 30px rgba(0, 0, 0, 0.35)",
        }}
      >
        <h1 style={{ margin: "0 0 6px 0", fontSize: "22px" }}>
          Challenge 115: Redux Toolkit
        </h1>
        <p style={{ margin: "0 0 18px 0", color: "#555555", fontSize: "14px" }}>
          الجمع، الطرح، الضرب، والقسمة عبر Redux Slice.
        </p>

        <div
          style={{
            backgroundColor: "#111111",
            color: "#ff4d8d",
            borderRadius: "12px",
            padding: "18px",
            textAlign: "center",
            fontSize: "34px",
            fontWeight: 800,
            marginBottom: "16px",
          }}
        >
          {value}
        </div>

        <label style={{ display: "block", marginBottom: "16px", fontWeight: 600 }}>
          Value / Payload:
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            style={{
              display: "block",
              width: "100%",
              boxSizing: "border-box",
              marginTop: "6px",
              padding: "10px 12px",
              borderRadius: "8px",
              border: "1.5px solid #111111",
            }}
          />
        </label>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "10px",
            marginBottom: "10px",
          }}
        >
          <button
            type="button"
            onClick={() => dispatch(add(amount))}
            style={{ ...btnBase, backgroundColor: "#ff4d8d", color: "#ffffff" }}
          >
            Add (+)
          </button>
          <button
            type="button"
            onClick={() => dispatch(subtract(amount))}
            style={{ ...btnBase, backgroundColor: "#fff0f6", color: "#111111" }}
          >
            Subtract (-)
          </button>
          <button
            type="button"
            onClick={() => dispatch(multiply(amount))}
            style={{ ...btnBase, backgroundColor: "#fff0f6", color: "#111111" }}
          >
            Multiply (×)
          </button>
          <button
            type="button"
            onClick={() => dispatch(divide(amount))}
            style={{ ...btnBase, backgroundColor: "#ff4d8d", color: "#ffffff" }}
          >
            Divide (÷)
          </button>
        </div>

        <button
          type="button"
          onClick={() => dispatch(reset())}
          style={{
            ...btnBase,
            width: "100%",
            backgroundColor: "#111111",
            color: "#ffffff",
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
