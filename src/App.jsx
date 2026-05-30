import React, { useContext, useId } from "react";
import "./global.css";
import PageNotFound from "./pages/PageNotFound";
import MainNavbarConatiner from "./components/NavbarComponents/MainNavbarConatiner";
import { Outlet } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AUTHCONTEXTAPI } from "./context/AuthContext";

const App = () => {
 
  return (
    <div className="bg-(--primary-color) min-h-screen">
      <Toaster />
      <MainNavbarConatiner />
      <section className="sm:px-9.5 sm:py-5 px-1.5 py-2">
        <Outlet />
      </section>
    </div>
  );
};

export default App;
