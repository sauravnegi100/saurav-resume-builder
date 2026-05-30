import React from "react";
import { FaHome } from "react-icons/fa";
import { HiTemplate } from "react-icons/hi";
import { IoLogInSharp } from "react-icons/io5";
import { LuNotebookPen } from "react-icons/lu";
import { MdOutlineMiscellaneousServices } from "react-icons/md";
import { NavLink } from "react-router-dom";

const MobileView = () => {
  return (
    <article className="h-[250px]  w-[50%] bg-(--secondary-color) shadow-2xl rounded-b-lg fixed top-[70px] right-0 ">
      <ul id="mobileViewUl" className="flex p-5 flex-col gap-2">
        <li>
          <NavLink to={"/"} className={"flex items-center gap-2 text-lg"}>
            <span className="text-(--accent-color)">
              <FaHome />
            </span>
            <span>Home</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to={"/services"}
            className={"flex items-center gap-2 text-lg"}
          >
            <span className="text-(--accent-color)">
              <MdOutlineMiscellaneousServices />
            </span>
            <span>Services</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to={"/templates"}
            className={"flex items-center gap-2 text-lg"}
          >
            <span className="text-(--accent-color)">
              <HiTemplate />
            </span>
            <span>Templates</span>
          </NavLink>
        </li>
        <li>
          <NavLink to={"/login"} className={"flex items-center gap-2 text-lg"}>
            <span className="text-(--accent-color)">
              <IoLogInSharp />
            </span>
            <span>Login</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to={"/register"}
            className={"flex items-center gap-2 text-lg"}
          >
            <span className="text-(--accent-color)">
              <LuNotebookPen />
            </span>
            <span>Register</span>
          </NavLink>
        </li>
      </ul>
    </article>
  );
};

export default MobileView;
