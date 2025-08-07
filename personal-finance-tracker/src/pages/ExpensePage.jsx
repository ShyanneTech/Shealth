import React from "react";
import ExpenseList from "../components/ExpenseList";
import { useState, useEffect } from "react";
import JustName from "../components/JustName";
import { CiSearch } from "react-icons/ci";
// import { useNavigate } from "react-router-dom";

const ExpensePage = () => {
  const [expenses, setExpenses] = useState([]);
  const [addExpense, setAddExpense] = useState(false);
  // state for search result
  const [searchCategory, setSearchCategory] = useState("");
  // use effect to monitor the

  // For the form
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

  // AXIOS IS BETTER
  const handleSubmit = (e) => {
    e.preventDefault();
    const expense = { title, amount, date };
    fetch("http://localhost:8000/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(expense),
    })
      .then(() => {
        return fetch("http://localhost:8000/expenses");
      })
      .then((res) => res.json())
      .then((data) => {
        setExpenses(data);
      })
      .then(() => {
        console.log("expense successfully added");
        setAddExpense(false);
        setDate("");
        setTitle("");
        setAmount();
      });
  };
  // SEARCH
  const filteredExpenses = expenses.filter((item) =>
    item.title.toLowerCase().startsWith(searchCategory.toLowerCase())
  );

  useEffect(() => {
    fetch("http://localhost:8000/expenses")
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setExpenses(data);
      });
  }, []);
  return (
    <div>
      <JustName />
      <div className="p-5 py-0 sm:px-4 sm:py-2  lg:px-8 lg:py-0 ">
        <div className="flex justify-between items-center">
          <h1 className="w-fit text-xl mb-3 md:text-2xl md:mt-2">Expenses</h1>
          {/* SEARCH ICON */}
          <p className="flex">
            <input
              type="text"
              placeholder="Search by category"
              className="border-2 rounded-md border-purple-300 p-1 focus:border-purple-500"
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
            />
            <CiSearch className="text-2xl sm:text-3xl text-purple-600 cursor-pointer" />
          </p>
        </div>

        <h2
          className="border w-fit px-3 py-2 mb-2  cursor-pointer md:text-lg rounded-xl"
          onClick={() => setAddExpense(true)}
        >
          <span className="font-bold text-purple-600">+</span> Add Expense
        </h2>
        {/* THE OVERLAY ADD EXPENSE PAGE */}
        {addExpense && (
          <div className="addExpense  fixed inset-0 bg-purple-200 bg-opacity-50 flex flex-col justify-center items-center">
            <div className="border-2 w-auto bg-white p-6 rounded-xl sm:w-1/2 md:max-w-lg">
              <h1 className="text-purple-600 text-lg font-semibold mb-2 md:text-xl md:mb-3">
                Add Expense Page
              </h1>
              <form
                className="  outline-none bg-white "
                onSubmit={handleSubmit}
              >
                <div className=" flex  items-center mb-2">
                  <label className="text-purple-500   md:text-lg">
                    Category
                  </label>
                  <input
                    type="text "
                    className="border-2 ml-4 rounded-lg border-purple-400 p-2 text-sm w-full text-gray-500 md:text-base "
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="eg.Food"
                  />
                </div>
                <div className=" flex  items-center mb-2 ">
                  <label className="text-purple-500  md:text-lg">Amount</label>
                  <input
                    type="text"
                    className="border-2 ml-6 rounded-lg border-purple-400 p-2 text-sm w-full text-gray-500 md:text-base"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>
                <div className=" flex  items-center mb-2 ">
                  <label className="text-purple-500 md:text-lg">Date</label>
                  <input
                    type="text"
                    className="border-2 ml-12 rounded-lg border-purple-400 p-2 text-sm w-full text-gray-500 md:text-base"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    placeholder="DD/MM/YYYY"
                  />
                </div>
                <button className="rounded-lg px-4 py-2 bg-purple-500 bg-opacity-60 w-full mt-5 text-white font-semibold md:py-3 md:text-lg hover:bg-purple-600">
                  Add Expense
                </button>
              </form>
            </div>
          </div>
        )}

        {/* replace expenses with FILTEREDEPENSES.. */}

        {expenses && (
          <ExpenseList expenses={filteredExpenses} setExpenses={setExpenses} />
        )}
      </div>
    </div>
  );
};

export default ExpensePage;
