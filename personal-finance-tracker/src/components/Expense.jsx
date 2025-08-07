import React from "react";

import { useEffect, useState } from "react";
import ExpenseList from "./ExpenseList";

const Expense = () => {
  const [expenses, setExpenses] = useState(null);
  // let recentExpense
  // {expenses &&  recentExpense = expenses.slice(0, 3)}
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
    <div className=" w-ful py-4 ">
      <h1 className="text-center font-bold text-xl sm:text-2xl text-purple-600 mb-4">
        Recent Expenses
      </h1>
      {expenses && <ExpenseList expenses={expenses} />}

      <div className="border-2 md:border-l-0 flex flex-col border-r-6 ">
        {/* <div className="flex justify-between py-4 px-2">
          <p className="text-xl sm:text-2xl font-bold">Expenses</p>
          <p className="text-xl sm:text-2xl font-bold">Amount ($)</p>
          <p>"border-2 md:border-l-0 flex flex-col border-r-6</p>
        </div> */}
        {/* Me maniplating with json-server */}
      </div>
    </div>
  );
};

export default Expense;
