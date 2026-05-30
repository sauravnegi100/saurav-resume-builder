import React, { useContext, useState } from "react";
import { BiSolidError } from "react-icons/bi";
import { AUTHCONTEXTAPI } from "../../context/AuthContext";
import toast from "react-hot-toast";
import MainPortal from "../../utilities/MainPortal";
import { Await } from "react-router-dom";

const DeleteAccount = () => {
  let { state, dispatch, userDeleteAccount } = useContext(AUTHCONTEXTAPI);

  let isPortalVisible = state?.isPortalVisible;
  let username = state?.isAuthUser?.username;

  let [inputState, setInputState] = useState("");
  let [passwordComp, setPasswordComp] = useState(false);

  let handleSubmit = (e) => {
    e.preventDefault();

    if (inputState == username?.toUpperCase()) {
      console.log(inputState);
      dispatch({ type: "PORTAL" });
    } else {
      toast.error("Please type the same as instructed!");
    }
  };

  let handleDelete = async (e) => {
    e.preventDefault();
    await userDeleteAccount();
    window.location.assign("/");
  };

  return (
    <article className="bg-(--secondary-color) h-[400px] w-[700px] rounded-md">
      <header className="h-[22%] bg-(--accent-color) rounded-t-md text-center content-center">
        <h1 className="text-(--text-accent) text-[24px] font-semibold">
          Delete Account
        </h1>
      </header>

      <main className="p-5 h-[60%]">
        <header className="bg-red-100 h-[70px] rounded-md border-2 border-red-300 p-4 flex gap-2 ">
          <BiSolidError className="text-red-400 text-[20px]" />
          <p className="text-[14px]">
            Deleting your account will also cancel all your paid plans , if you
            have purchased any , Once deleted account can't be recovered !{" "}
          </p>
        </header>
        <main className="mt-6  h-[78%] flex flex-col justify-evenly">
          <p>
            To Delete Your Account Kindly type{" "}
            <span className="font-semibold text-(--accent-color)">
              "{username?.toUpperCase()}"
            </span>{" "}
            the same below .
          </p>
          <form onSubmit={handleSubmit} className="flex justify-between">
            <input
              className="border py-2 w-[50%] px-3 outline-none border-2 border-(--border-accent) rounded-md"
              onChange={(e) => setInputState(e.target.value)}
              value={inputState}
            />
            <button
              className={` py-2 w-[20%] rounded-md  font-semibold ${inputState == username?.toUpperCase() ? "cursor-pointer bg-red-600 text-(--text-accent)" : "cursor-not-allowed text-(--text-accent2) bg-(--border-accent) "} `}
            >
              Delete
            </button>
          </form>
        </main>
      </main>

      {isPortalVisible && (
        <MainPortal>
          <article className="h-[220px] w-[500px]  rounded-md bg-(--secondary-color)">
            <header className="bg-(--accent-color) h-[30%] rounded-t-md text-[18px] text-(--text-accent) text-center content-center">
              <p>To Delete Your Account please Confirm your password ?</p>
            </header>

            <main className="flex flex-col justify-between items-center py-5">
              <form className="flex flex-col gap-4 items-center">
                <input className="border py-2 w-[300px] border-2 border-(--border-accent) rounded-md outline-none px-2" />
                <button
                  onClick={handleDelete}
                  className="bg-(--accent-color) text-(--text-accent) py-1.5 rounded-md w-[50%]"
                >
                  Press to Confirm
                </button>
              </form>
            </main>
          </article>
        </MainPortal>
      )}
    </article>
  );
};

export default DeleteAccount;
