import React from "react";
import { Link } from "react-router-dom";
import dummy from "../assets/images/dummy.png";
import { useContext } from "react";
// import { Themecontext } from "./Themecontext";
const Main = () => {
  // const { bgColor, toggleBg } = useContext(Themecontext);
  return (
    <section
      className={` w-full px-6 flex flex-col md:flex-row md:justify-between lg:px-8 `}
    >
      <div className=" z-50 text-center relative md:text-left  md:w-3/5 lg:w-1/2  lg:pt-14   ">
        <h1
          className={` text-2xl font-bold max-w-lg leading-relaxed m-auto sm:text-4xl sm:mt-3  sm:leading-normal md:text-4xl md:max-w-md md:m-0 md:leading-10 md:mt-10 lg:text-6xl lg:max-w-3xl`}
        >
          It is time to take full control of your
          <span className="text-purple-600 font-bold"> WEALTH</span>...
        </h1>
        <div className="absolute w-14 h-14 sm:w-20 sm:h-20 rounded-full top-2 right-4 bg-purple-300 z-[-10]  md:top-6 md:-left-4 lg:top-20 lg:w-24 lg:h-24"></div>
        <p
          className={`  max-w-sm mb-5 mt-3  m-auto sm:max-w-lg sm:text-lg md:mx-0 md:text-2xl md:mb-14 md:mt-6 lg:max-w-2xl lg:mb-20`}
        >
          Sh<span className="text-purple-600 font-bold">ealth</span> is here to
          make that thought of great wealth management a reality
        </p>
        <Link
          to="/login"
          className="bg-purple-300 px-10 py-2 rounded-md font-bold text-white cursor-pointer mb-4 hover:bg-purple-600 text-base md:py-4 md:px-14 md:text-xl lg:text-2xl lg:px-16"
        >
          Get Started
        </Link>
      </div>
      <div className=" pt-4 flex items-center justify-center mt-5 relative md:items-start  ">
        <img src={dummy} alt="" className="w-56 md:w-64 lg:w-7/12 z-30" />
        {/* comming back to add box shadow either to the phone or the cirxle */}
        <div className="hidden md:flex w-32 h-32 rounded-full absolute bg-purple-400 -right-10 z-20 -top-6 lg:right-20 lg:w-40 lg:h-40 lg:-top-12 "></div>
      </div>
    </section>
  );
};

export default Main;
