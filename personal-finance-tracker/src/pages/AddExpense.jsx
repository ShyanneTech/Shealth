import React from "react";
import JustName from "../components/JustName";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AddExpense = () => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const expense = { title, amount, date };
    fetch("http://localhost:8000/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(expense),
    }).then(() => {
      console.log("expense successfully added");
      navigate(-1);
      setDate("");
      setTitle("");
      setAmount();
    });
  };
  return (
    <div>
      <JustName />
      <div className="addExpense">
        <h1>Add Expense</h1>
        <form
          className="border-2 border-red-600 mt-4 outline-none"
          onSubmit={handleSubmit}
        >
          <div>
            <label>Category</label>
            <input
              type="text "
              className="border-2 ml-4"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="eg.Food"
            />
          </div>
          <div>
            <label>Amount</label>
            <input
              type="text"
              className="border-2 ml-4"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <div>
            <label>Date</label>
            <input
              type="text"
              className="border-2 ml-4"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="DD/MM/YYYY"
            />
          </div>
          <button className="rounded-lg px-4 py-2 bg-slate-500 mt-5">
            Add Expense
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddExpense;
