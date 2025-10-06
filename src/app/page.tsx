"use client";

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  increment,
  decrement,
  reset,
  incrementByAmount,
} from "../features/counter/counterSlice";
import { RootState } from "@/redux/store";

export default function Home() {
  const [amount, setAmount] = React.useState("");
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  function handleIncrement() {
    dispatch(increment());
  }

  function handleDecrement() {
    dispatch(decrement());
  }

  function handleReset() {
    dispatch(reset());
  }

  function handleAddAmount() {
    dispatch(incrementByAmount(Number(amount)));
  }

  return (
    <main className="mainWrapper">
      <button className="button" onClick={handleReset}>
        Reset
      </button>
      <div className="subWrapper">
        <button className="button" onClick={handleIncrement}>
          +
        </button>
        <p>{count}</p>
        <button className="button" onClick={handleDecrement}>
          -
        </button>
      </div>
      <input
        type="text"
        placeholder="Enter amount"
        value={amount}
        className="input"
        onChange={(e) => setAmount(e.target.value)}
      />
      <button className="button" onClick={handleAddAmount}>
        Add amount
      </button>
    </main>
  );
}
