import React, { use, useState } from "react";
import { useContext } from "react";
import toast from "react-hot-toast";
import { FaKey, FaUser } from "react-icons/fa";
import { IoEye, IoEyeOff } from "react-icons/io5";
import { MdEmail, MdError } from "react-icons/md";
import { RiLockPasswordFill } from "react-icons/ri";
import { NavLink, useNavigate } from "react-router-dom";
import { AUTHCONTEXTAPI } from "../../context/AuthContext";

const Register = () => {
  let InitialRegisterState = {
    username: "",
    email: "",
    password: "",
    isSubscribe: false,
    confirmPassword: "",
    PhoneNo: "",
    userImage: "https://i.ibb.co/cfPxhyF/user.png",
    githubLink: "",
    linkedIn: "",
    dob: "",
    gender: "",
    professionalSummary: "",
    eduction: {
      degree: {
        university: "",
        degreeName: "",
        degreeYop: "",
        degreePercentage: "",
      },
      diploma: {
        diplomaBoard: "",
        diplomaName: "",
        diplomaYop: "",
        diplomaPercentage: "",
      },
      intermediate: {
        interBoard: "",
        interYop: "",
        interPercentage: "",
      },
      highSchool: {
        highSchoolBoard: "",
        highSchoolYop: "",
        highSchoolPercentage: "",
      },
    },

    experience: [
      {
        companyName: "",
        dateOfJoin: "",
        dateOfRelease: "",
        role: "",
        description: "",
      },
    ],
    address: {
      city: "",
      state: "",
      country: "",
      completeAddress: "",
    },
    role: "",
    certificates: [],

    skills: [],
    projects: [
      {
        projectName: "",
        description: "",
        techStack: "",
      },
    ],
  };
  let [isPasswordVisible, setIsPasswordVisible] = useState(false);
  let [isCnfPasswordVisible, setIsCNfPasswordVisible] = useState(false);
  let navigate = useNavigate();

  let [registerData, setRegisterData] = useState(InitialRegisterState);
  let { genrateOTP, dispatch, state } = useContext(AUTHCONTEXTAPI);

  let {
    username,
    email,
    password,

    confirmPassword,
  } = registerData;

  let handleChange = (e) => {
    let name = e.target.name;
    let value = e.target.value;
    let nameRegex = /^[a-zA-Z" "]+$/;

    if (value == "" || (name == "username" && nameRegex.test(value))) {
      setRegisterData({ ...registerData, [name]: value });
    }

    // ? Only for email, password , confirmPassword
    if (name == "email" || name == "password" || name == "confirmPassword") {
      setRegisterData({ ...registerData, [name]: value });
    }
  };

  let regEx =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  let handleSubmit = (e) => {
    e.preventDefault();

    if (password == confirmPassword) {
      if (password.length >= 8 && regEx.test(password)) {
        // ? registraion logic

        // ? fetching If uSer Present
        let isUserPresent = state?.allUsers.find((user) => {
          return user.email == email;
        });

        if (!isUserPresent) {
          genrateOTP();
          toast.success(`OTP sent to ${email}`);
          dispatch({
            type: "SET_WHICH_VALIDATION",
            payload: "registerValidation",
          });

          dispatch({
            type: "SET_REGISTERDATA",
            payload: registerData,
          });
          navigate("/otp_validation");
        } else {
          toast.error("User Already Existed");
        }
      } else {
        toast.error("Please fill proper details");
      }

      console.log({
        username: username?.trim(),
        email,
        password,
        confirmPassword,
      });
    } else {
      toast.error("Please match the password");
    }
  };

  return (
    <section className="h-[calc(100vh-110px)] flex justify-center items-center px-5">
      <article className="pb-5 w-[430px] bg-(--secondary-color) rounded-lg flex flex-col ">
        <header className="h-[70px] text-(--text-accent) bg-(--accent-color) text-center content-center text-2xl font-semibold rounded-t-lg">
          <h1>Registration form</h1>
        </header>
        <main className=" h-[65%] p-5  ">
          <form
            onSubmit={handleSubmit}
            className=" flex flex-col justify-center gap-7"
          >
            <div className="border-2 border-(--border-accent) h-[50px] rounded-md flex ">
              <span className="w-[12%]  bg-(--accent-color) text-(--secondary-color) flex justify-center items-center text-xl rounded-l-[5px]  ">
                <FaUser />
              </span>
              <input
                className="border-none outline-0 w-[88%] px-4"
                placeholder="Enter your name"
                name="username"
                value={username}
                onChange={handleChange}
              />
            </div>

            <div className="border-2 border-(--border-accent) h-[50px] rounded-md flex ">
              <span className="w-[12%]  bg-(--accent-color) text-(--secondary-color) flex justify-center items-center text-xl rounded-l-[5px]  ">
                <MdEmail />
              </span>
              <input
                className="border-none outline-0 w-[88%] px-4"
                placeholder="Enter your Email"
                name="email"
                value={email}
                type="email"
                onChange={handleChange}
              />
            </div>
            <div className="border-2 border-(--border-accent) h-[50px] rounded-md flex relative">
              <span className="w-[12%]  bg-(--accent-color) text-(--secondary-color) flex justify-center items-center text-xl rounded-l-[5px]  ">
                <RiLockPasswordFill />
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
              <div className="absolute -bottom-[22px] sm:left-16 w-[110%]   text-red-700 sm:text-[14px] text-[12px]">
                {!regEx.test(password) && password.length > 0 ? (
                  <p className="flex items-center gap-1">
                    <MdError /> Password must contain 0-9, A-Z, a-z, $%#@&
                  </p>
                ) : (
                  ""
                )}
              </div>
            </div>
            <div className="border-2 border-(--border-accent) h-[50px] rounded-md flex relative ">
              <span className="w-[12%]  bg-(--accent-color) text-(--secondary-color) flex justify-center items-center text-xl rounded-l-[5px]  ">
                <FaKey />
              </span>
              <input
                className="border-none outline-0 w-[88%] px-4"
                placeholder="Confirm password"
                type={isCnfPasswordVisible ? "text" : "password"}
                name="confirmPassword"
                value={confirmPassword}
                onChange={handleChange}
              />
              <span
                onClick={() => setIsCNfPasswordVisible(!isCnfPasswordVisible)}
                className="absolute right-4 top-3 text-xl text-(--text-accent2) cursor-pointer"
              >
                {isCnfPasswordVisible ? <IoEyeOff /> : <IoEye />}
              </span>
              <div className="absolute -bottom-[25px] sm:left-16  text-red-700 sm:text-[14px] text-[12px]">
                {password != confirmPassword && confirmPassword.length > 0 ? (
                  <p className="flex items-center gap-1">
                    <MdError /> Password mismatch
                  </p>
                ) : (
                  ""
                )}
              </div>
            </div>

            <div>
              <button className="bg-(--accent-color) w-full text-(--text-accent) py-2 rounded-md text-xl mt-1 cursor-pointer hover:bg-(--hover-button)">
                Register
              </button>
            </div>
          </form>
        </main>

        <footer className="px-5 text-(--accent-color) text-center">
          <NavLink to={"/login"}>Already have an account ?</NavLink>
        </footer>
      </article>
    </section>
  );
};

export default Register;
