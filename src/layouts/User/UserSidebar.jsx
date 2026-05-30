import React, { useContext } from "react";
import {
  FaFile,
  FaHeart,
  FaImages,
  FaKey,
  FaTrash,
  FaUser,
  FaUserEdit,
} from "react-icons/fa";
import { RiLogoutBoxFill } from "react-icons/ri";

import { NavLink } from "react-router-dom";
import { AUTHCONTEXTAPI } from "../../context/AuthContext";

const UserSidebar = () => {
  let { handleLogout } = useContext(AUTHCONTEXTAPI);

  return (
    <article className=" h-[calc(100vh-200px)]  flex flex-col justify-between">
      <ul id="userSideBarUl" className="flex flex-col gap-4">
        <li className="">
          <NavLink
            end
            to={"/user_profile"}
            className={"flex items-center gap-3"}
          >
            <span className="text-(--accent-color)">
              <FaUser />
            </span>
            <span>User Profile</span>
          </NavLink>
        </li>
        <li className="">
          <NavLink to={"update_profile"} className={"flex items-center gap-2"}>
            <span className="text-(--accent-color)">
              <FaUserEdit className="text-[20px]" />
            </span>
            <span>Update Profile</span>
          </NavLink>
        </li>{" "}
        <li className="">
          <NavLink
            to={"update_profile_picture"}
            className={"flex items-center gap-3"}
          >
            <span className="text-(--accent-color)">
              <FaImages />
            </span>
            <span>Update Picture</span>
          </NavLink>
        </li>{" "}
        <li className="">
          <NavLink to={"change_password"} className={"flex items-center gap-3"}>
            <span className="text-(--accent-color)">
              <FaKey />
            </span>
            <span>Change Password</span>
          </NavLink>
        </li>{" "}
        <li className="">
          <NavLink
            to={"favourite_templates"}
            className={"flex items-center gap-3"}
          >
            <span className="text-pink-600 ">
              <FaHeart />
            </span>
            <span>Favourite Templates</span>
          </NavLink>
        </li>{" "}
        <li className="">
          <NavLink to={"my_projects"} className={"flex items-center gap-3"}>
            <span className="text-(--accent-color)">
              <FaFile />
            </span>
            <span>My Projects</span>
          </NavLink>
        </li>{" "}
        <li className="text-red-700">
          <NavLink
            to={"user_delete_account"}
            className={"flex items-center gap-3"}
          >
            <span className="">
              <FaTrash />
            </span>
            <span>Delete Account</span>
          </NavLink>
        </li>
      </ul>

      <div
        onClick={handleLogout}
        className="flex items-center cursor-pointer  gap-2 bg-red-600 rounded-md px-2 text-white py-0.5"
      >
        <span>
          <RiLogoutBoxFill />
        </span>
        <span>Logout</span>
      </div>
    </article>
  );
};

export default UserSidebar;
