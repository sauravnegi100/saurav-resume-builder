import { useContext, useRef, useState } from "react";
import { IoShieldCheckmark } from "react-icons/io5";
import { NavLink, useNavigate } from "react-router-dom";
import { AUTHCONTEXTAPI } from "../../context/AuthContext";
import toast from "react-hot-toast";
import { useEffect } from "react";

const OtpValidation = () => {
  let { state, userSignUp } = useContext(AUTHCONTEXTAPI);
  let navigate = useNavigate();
  console.log(state);
  console.log(state.genratedOtp);

  let initialOtpState = {
    box1: "",
    box2: "",
    box3: "",
    box4: "",
  };

  let [otpState, setOtpState] = useState(initialOtpState);
  let handleChange = (e, nexRef) => {
    let name = e.target.name;
    let value = e.target.value;

    if (value.length <= 1) {
      if ("0123456789".includes(value)) {
        setOtpState({ ...otpState, [name]: value });
        nexRef.current.focus();
      }
    }
  };

  let box1Ref = useRef();
  let box2Ref = useRef();
  let box3Ref = useRef();
  let box4Ref = useRef();

  let { box1, box2, box3, box4 } = otpState;

  let handleDelete = (e, prevRef, name) => {
    if (e.key == "Backspace") {
      let currentValue = e.target.value;

      if (currentValue === "" && prevRef) {
        setOtpState((prev) => ({ ...prev, [prevRef.current.name]: "" }));
        prevRef.current.focus();
      }

      setOtpState((prev) => ({ ...prev, [name]: "" }));
    }
  };
  console.log(state);
  let handleSubmit = (e) => {
    e.preventDefault();

    let userEnteredOtp = box1 + box2 + box3 + box4;
    if (userEnteredOtp == state.genratedOtp) {
      if (state?.whichValidation == "registerValidation") {
        userSignUp(state.registerationData);
        setOtpState(initialOtpState);
        navigate("/login");
      }
      if (state?.whichValidation == "changePasswordValidation") {
        toast.success("OTP matched");
        navigate("/user_profile/change_password");
      }
    } else {
      toast.error("Invalid Otp");
    }
  };

  return (
    <section className="h-[calc(100vh-110px)] flex justify-center items-center px-10">
      <article className=" py-16 px-7  sm:p-8 bg-(--secondary-color) rounded-lg flex flex-col items-center justify-center gap-4">
        <header>
          <div className="h-[80px] w-[80px] bg-(--accent-color) rounded-full flex justify-center items-center">
            <IoShieldCheckmark className="text-(--text-accent) text-[40px]" />
          </div>
        </header>

        <main className=" w-full flex flex-col justify-center items-center gap-6">
          <h2 className="text-2xl font-semibold">Enter OTP Code</h2>
          <form onSubmit={handleSubmit}>
            <div className=" flex gap-2">
              <input
                className="border-2 border-(--border-accent) h-[65px] w-[65px] rounded-lg text-center text-[35px] outline-0 text-(--accent-color)"
                name="box1"
                ref={box1Ref}
                value={box1}
                onChange={(e) => handleChange(e, box2Ref)}
                onKeyDown={(e) => handleDelete(e, box1Ref, "box1")}
              />

              <input
                className="border-2 border-(--border-accent) h-[65px] w-[65px] rounded-lg text-center text-[35px] outline-0 text-(--accent-color)"
                name="box2"
                ref={box2Ref}
                value={box2}
                onChange={(e) => handleChange(e, box3Ref)}
                onKeyDown={(e) => handleDelete(e, box1Ref, "box2")}
              />
              <input
                className="border-2 border-(--border-accent) h-[65px] w-[65px] rounded-lg text-center text-[35px] outline-0 text-(--accent-color)"
                name="box3"
                ref={box3Ref}
                value={box3}
                onChange={(e) => handleChange(e, box4Ref)}
                onKeyDown={(e) => handleDelete(e, box2Ref, "box3")}
              />
              <input
                className="border-2 border-(--border-accent) h-[65px] w-[65px] rounded-lg text-center text-[35px] outline-0 text-(--accent-color)"
                name="box4"
                ref={box4Ref}
                value={box4}
                onChange={(e) => handleChange(e, box4Ref)}
                onKeyDown={(e) => handleDelete(e, box3Ref, "box4")}
              />
            </div>

            <div className="mt-6">
              <button className="bg-(--accent-color) w-full text-(--text-accent) py-2 rounded-lg ">
                Validate OTP
              </button>
            </div>
          </form>
        </main>
      </article>
    </section>
  );
};

export default OtpValidation;
