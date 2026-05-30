import React, { useContext, useState } from "react";
import { FaKey, FaLock, FaUnlock } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { AUTHCONTEXTAPI } from "../../context/AuthContext";
import toast from "react-hot-toast";
import axios from "axios";
import { IoEye, IoEyeOff } from "react-icons/io5";

const UserChangePassword = () => {
  let [isPasswordVisible, setIsPasswordVisible] = useState(false);
  let [isCnfPasswordVisible, setIsCNfPasswordVisible] = useState(false);
  let initialData = {
    oldPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  };

  let { state, handleLogout } = useContext(AUTHCONTEXTAPI);

  let [userEnteredData, setUserEnteredData] = useState(initialData);

  let { oldPassword, newPassword, confirmNewPassword } = userEnteredData;

  let regEx =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  let handleChange = (e) => {
    let name = e.target.name;
    let value = e.target.value;
    setUserEnteredData({ ...userEnteredData, [name]: value });
  };

  let handleSubmit = async (e) => {
    e.preventDefault();

    if (state?.whichValidation == "changePasswordValidation") {
      if (regEx.test(newPassword)) {
        if (newPassword == confirmNewPassword) {
          try {
            await axios.patch(
              `http://localhost:5000/all_users/${state?.isAuthUser?.id}`,
              { password: newPassword },
            );
            toast.success("password changed successfully");
            handleLogout();
          } catch (err) {
            console.log("change password", err);
          }
        } else {
          toast.error("password and confirm password must be same");
        }
      } else {
        toast.error("Password must contain 0-9, A-Z, a-z, $%#@&");
      }
    }

    if (oldPassword.trim() && newPassword.trim() && confirmNewPassword.trim()) {
      if (state?.isAuthUser?.password == oldPassword) {
        if (regEx.test(newPassword)) {
          if (newPassword == confirmNewPassword) {
            try {
              await axios.patch(
                `http://localhost:5000/all_users/${state?.isAuthUser?.id}`,
                { password: newPassword },
              );
              toast.success("password changed successfully");
              handleLogout();
            } catch (err) {
              console.log("change password", err);
            }
          } else {
            toast.error("password and confirm password must be same");
          }
        } else {
          toast.error("Password must contain 0-9, A-Z, a-z, $%#@&");
        }
      } else {
        toast.error("old Password does not match");
      }
    } else {
      toast.error("fields can not be empty");
    }
  };
  return (
    <section className="h-[calc(100vh-110px)] flex justify-center items-center px-5">
      <article className="pb-5 w-[430px] bg-(--secondary-color) rounded-lg flex flex-col ">
        <header className="h-[70px] text-(--text-accent) bg-(--accent-color) text-center content-center text-2xl font-semibold rounded-t-lg">
          <h1>Reset Password</h1>
        </header>
        <main className=" h-[65%] p-5  ">
          <form
            onSubmit={handleSubmit}
            className=" flex flex-col justify-center gap-3"
          >
            {!state?.whichValidation && (
              <div className="border-2 border-(--border-accent) h-[50px] rounded-md flex ">
                <span className="w-[12%]  bg-(--accent-color) text-(--secondary-color) flex justify-center items-center text-xl rounded-l-[5px]  ">
                  <FaUnlock />
                </span>
                <input
                  className="border-none outline-0 w-[88%] px-4"
                  placeholder="Enter old password"
                  name="oldPassword"
                  onChange={handleChange}
                  value={oldPassword}
                  type={"text"}
                />
              </div>
            )}
            <div className="relative border-2 border-(--border-accent) h-[50px] rounded-md flex ">
              <span className="w-[12%]  bg-(--accent-color) text-(--secondary-color) flex justify-center items-center text-xl rounded-l-[5px]  ">
                <FaKey />
              </span>
              <input
                className="border-none outline-0 w-[88%] px-4"
                placeholder="Enter new password"
                name="newPassword"
                onChange={handleChange}
                value={newPassword}
                type={isPasswordVisible ? "text" : "password"}
              />
              <span
                onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                className="absolute right-4 top-3 text-xl text-(--text-accent2) cursor-pointer z-2000"
              >
                {isPasswordVisible ? <IoEyeOff /> : <IoEye />}
              </span>
            </div>
            <div className=" relative border-2 border-(--border-accent) h-[50px] rounded-md flex ">
              <span className="w-[12%]  bg-(--accent-color) text-(--secondary-color) flex justify-center items-center text-xl rounded-l-[5px]  ">
                <FaLock />
              </span>
              <input
                className="border-none outline-0 w-[88%] px-4"
                placeholder="Confirm new password"
                name="confirmNewPassword"
                onChange={handleChange}
                value={confirmNewPassword}
                type={isCnfPasswordVisible ? "text" : "password"}
              />
              <span
                onClick={() => setIsCNfPasswordVisible(!isCnfPasswordVisible)}
                className="absolute right-4 top-3 text-xl text-(--text-accent2) cursor-pointer z-2000"
              >
                {isCnfPasswordVisible ? <IoEyeOff /> : <IoEye />}
              </span>

              {newPassword != confirmNewPassword &&
              confirmNewPassword.length > 0 ? (
                <p className="text-red-600 text-[14px] absolute -bottom-6 left-12">
                  Password mismatch
                </p>
              ) : (
                ""
              )}
            </div>

            <NavLink
              to={"/user_profile/forget_password"}
              className="text-(--accent-color) mt-3"
            >
              Try another way
            </NavLink>

            <div>
              <button className="bg-(--accent-color) w-full text-(--text-accent) py-2 rounded-md text-xl mt-4">
                Change Password
              </button>
            </div>
          </form>
        </main>

        <footer className="px-5 text-(--accent-color) text-center"></footer>
      </article>
    </section>
  );
};

export default UserChangePassword;
