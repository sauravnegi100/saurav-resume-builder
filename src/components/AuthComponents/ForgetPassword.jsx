import React, { useContext, useState } from "react";
import { FaKey, FaUser } from "react-icons/fa";

import { MdEmail } from "react-icons/md";

import { NavLink, useNavigate } from "react-router-dom";
import { AUTHCONTEXTAPI } from "../../context/AuthContext";
import { SiMinutemailer } from "react-icons/si";
import toast from "react-hot-toast";

const ForgetPassword = () => {
  let [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const { state, genrateOTP, dispatch } = useContext(AUTHCONTEXTAPI);
  let email = state?.isAuthUser?.email;
  let starLength = email?.substring(0, email.lastIndexOf("@")).length - 4;
  const navigate = useNavigate();
  let stars = "";
  for (let i = 0; i < starLength; i++) {
    stars += "*";
  }

  let handleClick = (e) => {
    e.preventDefault();
    genrateOTP();

    dispatch({
      type: "SET_WHICH_VALIDATION",
      payload: "changePasswordValidation",
    });
    toast.success("Otp sent successfully");
    navigate("/otp_validation");
  };
  return (
    <section className="h-[calc(100vh-110px)] flex justify-center items-center px-5">
      <article className="pb-5 w-[430px] bg-(--secondary-color) rounded-lg flex flex-col ">
        <header className="h-[70px] text-(--text-accent) bg-(--accent-color) text-center content-center text-2xl font-semibold rounded-t-lg">
          <h1>Forget password</h1>
        </header>
        <main className=" h-[65%] p-5  ">
          <form
            className=" flex flex-col justify-center gap-3"
            onSubmit={handleClick}
          >
            {state?.isAuthUser ? (
              <>
                <span>send otp to :</span>
                <p className="font-semibold flex items-center gap-2">
                  <SiMinutemailer className="text-(--accent-color) text-[20px]" />

                  {email.replace(
                    email.substring(2, email.lastIndexOf("@")),
                    stars +
                      email.substring(
                        email.lastIndexOf("@") - 2,
                        email.lastIndexOf("@"),
                      ),
                  )}
                </p>
              </>
            ) : (
              <div className="border-2 border-(--border-accent) h-[50px] rounded-md flex ">
                <span className="w-[12%]  bg-(--accent-color) text-(--secondary-color) flex justify-center items-center text-xl rounded-l-[5px]  ">
                  <MdEmail />
                </span>
                <input
                  className="border-none outline-0 w-[88%] px-4"
                  placeholder="Enter your Email"
                />
              </div>
            )}

            <div>
              <button className="bg-(--accent-color) w-full text-(--text-accent) py-2 rounded-md text-xl mt-4">
                Send otp
              </button>
            </div>
          </form>
        </main>

        {!state?.isAuthUser && (
          <footer className="px-5 text-(--accent-color) flex flex-col sm:flex justify-between">
            <NavLink to={"/register"}>
              <span className="text-(--text-accent2)">Not a member </span>
              <span className="text-(--accent-color)">Register now ?</span>
            </NavLink>
            <NavLink to={"/login"} className={"flex gap-2"}>
              <span className="text-(--text-accent2)">Back to</span>
              <span className="text-(--accent-color)">Login ?</span>
            </NavLink>
          </footer>
        )}
      </article>
    </section>
  );
};

export default ForgetPassword;
