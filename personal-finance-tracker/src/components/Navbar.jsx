import React from "react";
import { Link } from "react-router-dom";
import { useState, useContext } from "react";
// import { Themecontext } from "./Themecontext";

const Navbar = () => {
  // accesng the bg color from my theme context
  // const { bgColor } = useContext(Themecontext);

  const [menuBtn, setMenuBtn] = useState(false);
  // creating toggle function

  const toggleNavBar = () => {
    setMenuBtn(!menuBtn);
  };
  return (
    <div className={`flex p-6 sm:px-4 sm:py-2 items-center lg:px-8`}>
      <div className="flex justify-between items-center  w-full relative">
        <div>
          <Link to="/">
            <h1 className={`text-2xl sm:text-4xl font-bold cursor-pointer`}>
              Sh<span className="text-purple-600">ealth</span>
            </h1>
          </Link>
        </div>
        {/* menubtn */}
        <svg
          clipRule="evenodd"
          fillRule="evenodd"
          strokeLinejoin="round"
          strokeMiterlimit="2"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          className="w-8 flex items-center justify-center md:hidden cursor-pointer"
          onClick={toggleNavBar}
        >
          <path
            d="m22 16.75c0-.414-.336-.75-.75-.75h-18.5c-.414 0-.75.336-.75.75s.336.75.75.75h18.5c.414 0 .75-.336.75-.75zm0-5c0-.414-.336-.75-.75-.75h-18.5c-.414 0-.75.336-.75.75s.336.75.75.75h18.5c.414 0 .75-.336.75-.75zm0-5c0-.414-.336-.75-.75-.75h-18.5c-.414 0-.75.336-.75.75s.336.75.75.75h18.5c.414 0 .75-.336.75-.75z"
            fillRule="nonzero"
          />
        </svg>

        <div
          className={` mr-3 ${
            menuBtn ? "flex" : "hidden"
          } flex-col text-base font-bold absolute -right-3 top-16 z-30 bg-violet-300  p-6   rounded-md gap-6 pr-16 md:relative md:flex md:flex-row md:right-0 md:top-0 md:bg-transparent md:mr-0 md:pr-0 md:text-lg md:gap-14 lg:text-xl lg:gap-20 lg:mr-6`}
        >
          <li>
            {/* STILL HAVE TO DO WITH THE MOST PREFERRED COLOR FOR HOVER */}
            {/* still have to deal with equal undelines */}
            <Link
              to="/"
              className=" text-white p-2 pl-0  border-2 border-transparent border-b-purple-300 transition duration-300 ease-in-out sm:border-b-purple-600 sm:text-black sm:pl-2"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/aboutus"
              className=" text-gray-500 w-full p-2 pl-0 border-2 border-transparent border-b-purple-300 transition duration-300 ease-in-out hover:text-white  sm:pl-2 sm:hover:text-black sm:hover:border-b-purple-600 "
            >
              AboutUs
            </Link>
          </li>

          <li>
            <Link
              to="/login"
              className=" text-gray-500 w-full p-2 pl-0 border-2 border-transparent border-b-purple-300 transition duration-300 ease-in-out hover:text-white  sm:pl-2 sm:hover:text-black sm:hover:border-b-purple-600 "
            >
              Login
            </Link>
          </li>
          <li>
            <Link
              to="/"
              className=" text-gray-500 w-full p-2 pl-0 border-2 border-transparent border-b-purple-300 transition duration-300 ease-in-out hover:text-white  sm:pl-2 sm:hover:text-black sm:hover:border-b-purple-600 "
            >
              SignUp
            </Link>
          </li>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
