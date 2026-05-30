import React, { useContext, useState } from "react";
import { FaKey, FaUser } from "react-icons/fa";
import { IoEye, IoEyeOff } from "react-icons/io5";
import { MdEmail } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { NavLink, useNavigate } from "react-router-dom";
import { AUTHCONTEXTAPI } from "../../context/AuthContext";
import toast from "react-hot-toast";

const Login = () => {
  let [isPasswordVisible, setIsPasswordVisible] = useState(false);

  let { state, userLogin, getAllUsersFromDb } = useContext(AUTHCONTEXTAPI);

  let initialLoginstate = { email: "", password: "" };

  let [loginState, setLoginState] = useState(initialLoginstate);

  let { email, password } = loginState;

  let handleChange = (e) => {
    setLoginState({ ...loginState, [e.target.name]: e.target.value });
  };

  let navigate = useNavigate();

  let handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await userLogin(loginState);
      getAllUsersFromDb();
      navigate("/");
    } catch (error) {
      console.log(error);
      return false;
    }
  };

  return (
    <section className="h-[calc(100vh-110px)] flex justify-center items-center px-5">
      <article className="pb-5 w-[430px] bg-(--secondary-color) rounded-lg flex flex-col ">
        <header className="h-[70px] text-(--text-accent) bg-(--accent-color) text-center content-center text-2xl font-semibold rounded-t-lg">
          <h1>Login Form</h1>
        </header>
        <main className=" h-[65%] p-5  ">
          <form
            onSubmit={handleSubmit}
            className=" flex flex-col justify-center gap-3"
          >
            <div className="border-2 border-(--border-accent) h-[50px] rounded-md flex ">
              <span className="w-[12%]  bg-(--accent-color) text-(--secondary-color) flex justify-center items-center text-xl rounded-l-[5px]  ">
                <MdEmail />
              </span>
              <input
                className="border-none outline-0 w-[88%] px-4"
                placeholder="Enter your Email"
                name="email"
                value={email}
                onChange={handleChange}
              />
            </div>
            <div className="border-2 border-(--border-accent) h-[50px] rounded-md flex relative">
              <span className="w-[12%]  bg-(--accent-color) text-(--secondary-color) flex justify-center items-center text-xl rounded-l-[5px]  ">
                <FaKey />
              </span>
              <input
                className="border-none outline-0 w-[88%] px-4"
                placeholder="Enter your Password"
                type={isPasswordVisible ? "text" : "password"}
                name="password"
                value={password}
                onChange={handleChange}
              />

              <span
                onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                className="absolute right-4 top-3 text-xl text-(--text-accent2) cursor-pointer"
              >
                {isPasswordVisible ? <IoEyeOff /> : <IoEye />}
              </span>
            </div>
            <NavLink to={"/forget_password"} className="text-(--accent-color)">
              Forget password ?
            </NavLink>

            <div>
              <button className="bg-(--accent-color) w-full text-(--text-accent) py-2 rounded-md text-xl mt-4">
                Login
              </button>
            </div>
          </form>
        </main>

        <footer className="px-5 text-(--accent-color) text-center">
          <NavLink to={"/register"}>
            <span className="text-(--text-accent2)">Not a member </span>
            <span className="text-(--accent-color)">Register now ?</span>
          </NavLink>
        </footer>
      </article>
    </section>
  );
};

export default Login;
