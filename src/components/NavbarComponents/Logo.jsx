import React from "react";
import LOGO from "../../Assets/Logos/favicon.png";
import { NavLink } from "react-router-dom";

const Logo = () => {
  return (
    <picture>
      <NavLink to={"/"} className="  sm:flex-row flex flex-col items-center  sm:gap-2">
        <img src={LOGO} className="h-[35px] md:h-[45px]" />
        <div className="lg:text-lg sm:text-md">
          <span className="text-(--accent-color) mr-1">Resume</span>
          <span>Builder</span>
        </div>
      </NavLink>
    </picture>
  );
};

export default Logo;
