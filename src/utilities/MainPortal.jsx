import React, { useContext } from "react";
import { createPortal } from "react-dom";
import { RxCross2 } from "react-icons/rx";
import { AUTHCONTEXTAPI } from "../context/AuthContext";

const MainPortal = ({ children }) => {
  let { dispatch } = useContext(AUTHCONTEXTAPI);
  return createPortal(
    <section className="h-[100vh] w-[100vw] fixed top-0 left-0 bg-[#00000060] flex justify-center items-center z-2000">
      <article className="relative">
        {" "}
        {children}{" "}
        <span
          onClick={() => dispatch({ type: "PORTAL" })}
          className="absolute -right-2 -top-5
         hover:text-red-600 text-[20px] border cursor-pointer text-white rounded-full "
        >
          <RxCross2 />
        </span>
      </article>
    </section>,
    document.getElementById("mainPortal"),
  );
};

export default MainPortal;
