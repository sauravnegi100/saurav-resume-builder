import React, { useContext } from "react";
import { NavLink } from "react-router-dom";
import { AUTHCONTEXTAPI } from "../../context/AuthContext";

import USERIMG from "../../Assets/Icons/user.png";
import toast from "react-hot-toast";

const AuthMenu = () => {
  let { state, dispatch, handleLogout } = useContext(AUTHCONTEXTAPI);

 
  return (
    <ul className=" gap-4 hidden  sm:flex items-center">
      {state?.isAuthUser == null ? (
        <>
          <li>
            <NavLink to={"/login"}>Login</NavLink>
          </li>
          <li>
            <NavLink to={"/register"}>Register</NavLink>
          </li>
        </>
      ) : (
        <>
          <li>
            <button onClick={handleLogout}>Logout</button>
          </li>
          <li>
            <NavLink to={"/user_profile"}>
              <div className="border-2 border-(--border-accent) rounded-full  overflow-hidden">
                <img
                  className="h-[40px] w-[40px] "
                  src={
                    state?.isAuthUser?.userImage
                      ? state?.isAuthUser?.userImage
                      : USERIMG
                  }
                />
              </div>
            </NavLink>
          </li>
        </>
      )}
    </ul>
  );
};

export default AuthMenu;
