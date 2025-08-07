import React from "react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const Login = () => {
  const [loginDetails, setLoginDetails] = useState([]);
  // WANT TO WORK ONMY LOGIN PAGE CONTINUING AFTER I WRITE THE CORRECT PASSSWORD AND EMAILf

  useEffect(() => {
    fetch("http://localhost:8000/logindetails")
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setExpenses(data);
      });
  }, []);
  return (
    <section className="p-6 sm:px-4 sm:py-2 lg:px-8 flex items-center flex-col lg:flex-row lg:justify-between">
      <div>
        <h1 className="text-center text-2xl font-bold max-w-xl leading-normal mb-6 lg:text-left lg:text-4xl lg:max-w-2xl lg:leading-snug">
          On your way to full freedom Sh
          <span className="text-purple-600">ealth</span> is here for you
        </h1>
      </div>
      <div className="rounded-md w-full p-5 py-8 bg-purple-200 flex flex-col gap-6 sm:w-3/4 lg:w-1/2 shadow-xl">
        <h1 className="text-center font-bold lg:text-4xl">Log In</h1>
        <div>
          <input
            type="email"
            name="Email"
            id=""
            placeholder="Email"
            className=" w-full rounded-sm px-4 py-2 text-black outline-none lg:py-3 lg:rounded-md"
          />
        </div>
        <div className="flex items-center ">
          <input
            type="password"
            name="Password"
            id=""
            placeholder="Password"
            className=" w-full rounded-sm px-4 py-2 text-black outline-none lg:rounded-tr-none lg:rounded-br-none lg:rounded-md lg:py-3  "
          />
          <div className="w-14 bg-purple-300 py-2 lg:py-3 lg:rounded-md lg:w-32 text-center lg:rounded-tl-none lg:rounded-bl-none">
            Show
          </div>
        </div>
        <div className=" w-full  flex justify-between py-2 ">
          <div>Keep me logged in</div>
          <a href="#" className="text-gray-500 cursor-pointer">
            Forgot password?
          </a>
        </div>
        <div>
          <Link to="/dashboard">
            <input
              type="submit"
              name="Login"
              id=""
              value="Login"
              className="  w-full rounded-sm px-4 py-2 text-black outline-none bg-white cursor-pointer lg:py-3 lg:rounded-md shadow hover:shadow-md "
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Login;
