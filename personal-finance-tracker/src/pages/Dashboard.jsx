import React from "react";
import Piechart from "../components/Piechart";
import Sync from "../components/Sync";
import Expense from "../components/Expense";
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <section className=" flex flex-col p-6 sm:px-4 sm:py-2 md:flex-row md:pl-0 md:pt-0 lg:pr-8 h-full w-screen ">
      {/* the left side div */}
      <div className="border flex justify-between items-start md:flex-col md:justify-normal md:items-center px-2 md:gap-6 gradient">
        <Link to="/">
          <h1 className="text-2xl font-bold sm:text-4xl ">
            Sh<span className="text-purple-600">ealth</span>
          </h1>
        </Link>
        <div className="flex flex-col justify-center items-center gap-1 ">
          <img
            src=""
            alt=""
            className="border-2 w-10 h-10 rounded-full sm:w-12 sm:h-12"
          />
          <p className="text-gray-400 sm:text-lg  lg:text-base">
            Welcome <span className="font-bold text-black">Sharon</span>
          </p>
        </div>
        <div className="text-left flex flex-col gap-2 ">
          <Link to="/expense">
            <p className="cursor-pointer text-lg">Expense Page</p>
          </Link>
          <Link to="/income">
            {/* <p className="cursor-pointer text-lg">Income Page</p> */}
          </Link>
        </div>
      </div>
      {/* Visualization */}
      <div className="w-full">
        <div className="flex flex-col ">
          <div>
            <Piechart />
          </div>
          <div>
            <Sync />
          </div>
        </div>
        {/* expense  */}
        <Expense />
      </div>
    </section>
  );
};

export default Dashboard;
