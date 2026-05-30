import React from "react";
import { NavLink } from "react-router-dom";

const Menu = () => {
  return (
    <ul className=" w-[30%] gap-4 hidden  sm:flex">
      <li>
        <NavLink to={"/"}>Home</NavLink>
      </li>
      <li>
        <NavLink to={"/services"}>Services</NavLink>
      </li>
      <li>
        <NavLink to={"/templates"}>Templates</NavLink>
      </li>
    </ul>
  );
};

export default Menu;
