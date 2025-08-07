import React from "react";
import { Link } from "react-router-dom";

const JustName = () => {
  return (
    <div className=" flex px-6 py-2 sm:px-4 sm:py-2 items-center lg:px-8 lg:py-0">
      <div className="flex ">
        <div>
          <Link to="/">
            <h1 className="text-black text-2xl sm:text-4xl font-bold cursor-pointer py-1">
              Sh<span className="text-purple-600">ealth</span>
            </h1>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default JustName;
