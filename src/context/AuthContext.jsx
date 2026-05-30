import React, { createContext, useEffect, useReducer } from "react";
import AuthReducer from "../Reducers/AuthReducer";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export const AUTHCONTEXTAPI = createContext();
const AuthContext = ({ children }) => {
  let initialAuthReducerState = {
    allUsers: null,
    isAuthUser: null,
    genratedOtp: "",
    whichValidation: null,
    registerationData: null,
    isPortalVisible: false,
  };

  let [state, dispatch] = useReducer(AuthReducer, initialAuthReducerState);

  let genrateOTP = () => {
    return dispatch({
      type: "SET_GENRATED_OTP",
      payload: Math.trunc(Math.random() * 8999) + 1000,
    });
  };

  // ? get All Users
  let getAllUsersFromDb = async () => {
    try {
      let { data } = await axios.get("http://localhost:5000/all_users");
      dispatch({ type: "SET_ALLUSERS", payload: data });
    } catch (error) {
      console.log("get All Users ", error);
    }
  };

  // ? User signUp

  let userSignUp = async (payload) => {
    try {
      let data = await axios.post("http://localhost:5000/all_users", payload);
      toast.success("Registration Successfully done");
    } catch (error) {
      toast.error("Registration failed");
      console.log(error);
    }
  };

  // ? Login User

  let userLogin = async (payload) => {
    try {
      let isUserPressent = state.allUsers?.find((user) => {
        return user.email == payload.email;
      });

      if (isUserPressent) {
        if (isUserPressent?.password == payload.password) {
          dispatch({ type: "LOGIN", payload: isUserPressent });
          window.localStorage.setItem("USERTOKEN", isUserPressent?.id);

          toast.success(`Welcome ${isUserPressent.username}`);
        } else {
          toast.error("Invalid Password");
        }
      } else {
        toast.error("User not Found");
      }
    } catch (error) {
      console.log("Login ", error);
    }
  };

  // ? Use Effect

  useEffect(() => {
    getAllUsersFromDb();
  }, []);

  useEffect(() => {
    let UserToken = window.localStorage.getItem("USERTOKEN");
    if (UserToken) {
      let user = state?.allUsers?.find((user) => {
        return user.id == UserToken;
      });

      dispatch({ type: "LOGIN", payload: user });
    }
  }, [state?.allUsers]);

  // ? handle logout

  let handleLogout = () => {
    toast.success("Logout Successfully");

    dispatch({ type: "LOGOUT" });
    window.localStorage.removeItem("USERTOKEN");
    window.location.assign("/");
  };

  // ? UserDeleteAccount

  let userDeleteAccount = async () => {
    try {
      let data = await axios.delete(
        `http://localhost:5000/all_users/${state?.isAuthUser?.id}`,
      );
      toast.success("Account deleted Successfully");
      window.localStorage.removeItem("USERTOKEN");
    } catch (error) {
      toast.error("Failed to delete Account");
      console.log("User delete account ", error);
    }
  };

  return (
    <AUTHCONTEXTAPI.Provider
      value={{
        state,
        dispatch,
        genrateOTP,
        userSignUp,
        userLogin,
        getAllUsersFromDb,
        handleLogout,
        userDeleteAccount,
      }}
    >
      {children}
    </AUTHCONTEXTAPI.Provider>
  );
};

export default AuthContext;
