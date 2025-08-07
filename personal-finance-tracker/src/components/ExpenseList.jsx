import React from "react";

import { AiOutlineDelete } from "react-icons/ai";

const ExpenseList = ({ expenses, setExpenses }) => {
  // const recentExpense = expenses.slice(0, 3);
  // const { id } = useParams();
  // WORKING ON MY HANDLEDELETE THINK IT HAS TO DO WITH APP.JSX

  // STILL DEALING WIITH DELETING.... DONE

  const handleDelete = (id) => {
    fetch(`http://localhost:8000/expenses/${id}`, {
      method: "DELETE",
    })
      .then((res) => {
        if (res.ok) {
          console.log("successfully deleted");
          return res.json();
        } else {
          console.log("failed to delete");
        }
      })
      .then(() => {
        return fetch("http://localhost:8000/expenses");
      })
      .then((res) => {
        if (res.ok) {
          const data = res.json();
          console.log(data);
          console.log("on point");
          return data;
        } else {
          console.log("oluwa saanu");
        }
      })
      .then((data) => {
        console.log("string: j2j2", data);
        setExpenses(data);
      });
  };
  return (
    <div className="expense-list border-2 border-b-0 md:flex-col ">
      <div className=" grid grid-cols-4 text-sm sm:text-base gap-3 font-medium px-1 py-2 border-b-2 md:text-lg">
        <p className="">Date</p>
        <p className="text-center">Category</p>
        <p className="text-center">Amount($)</p>
        <p className="text-right"></p>
      </div>
      {expenses.map((expense) => (
        <div
          className="expenseContainer  grid grid-cols-4 text-sm  px-1 py-2 border-b-2 md:text-base"
          key={expense.id}
        >
          <p className="">{expense.date}</p>
          <p className="text-center">{expense.title}</p>
          <p className="text-center">{expense.amount}</p>
          <p className="cursor-pointer  flex justify-end text-gray-400 ">
            <AiOutlineDelete
              className="  text-xl  hover:text-purple-600 sm:text-2xl"
              onClick={() => handleDelete(expense.id)}
            />
          </p>
        </div>
      ))}
    </div>
  );
};

export default ExpenseList;
