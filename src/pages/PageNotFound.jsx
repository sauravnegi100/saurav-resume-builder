import React from "react";
import DOGIMAGE from "../Assets/images/DOG.png";
import { NavLink } from "react-router-dom";

const PageNotFound = () => {
  return (
    <section className="min-h-screen flex justify-center items-center ">
      <article className="   rounded-2xl p-8 w-[90%] max-w-md text-center">
        <header>
          <h1 className="text-(--accent-color) text-5xl font-bold mb-2 animate-bounce">404</h1>
          <p className="text-gray-600 text-lg">Oops! Page not found 🐾</p>
        </header>

        <main className="my-6 flex justify-center">
          <img
            src={DOGIMAGE}
            alt="Lost Dog"
            className="h-[260px] "
          />
        </main>

        <footer>
          <NavLink
            to="/"
            className="inline-block bg-(--accent-color) text-(--text-accent) px-8 py-2 rounded-full font-semibold hover:scale-105 transition-transform"
          >
            Go Back Home
          </NavLink>
        </footer>
      </article>
    </section>
  );
};

export default PageNotFound;
