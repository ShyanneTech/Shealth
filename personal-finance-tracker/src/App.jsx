import { useState } from "react";
import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
} from "react-router-dom";
import HomePage from "./pages/HomePage";
import AboutUs from "./pages/AboutUs";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import Budgets from "./pages/Budgets";
import Blog from "./pages/Blog";
import IncomePage from "./pages/IncomePage";
import ExpensePage from "./pages/ExpensePage";
import AddExpense from "./pages/AddExpense";

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
        <Route index element={<HomePage />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/budgets" element={<Budgets />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/expense" element={<ExpensePage />} />
        <Route path="/income" element={<IncomePage />} />
        <Route path="/addExpense" element={<AddExpense />} />
      </>
    )
  );
  return <RouterProvider router={router} />;
}

export default App;
