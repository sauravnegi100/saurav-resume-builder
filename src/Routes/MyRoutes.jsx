import { createBrowserRouter } from "react-router-dom";
import PageNotFound from "../pages/PageNotFound";
import App from "../App";
import Home from "../pages/Home";
import Login from "../components/AuthComponents/Login";
import Register from "../components/AuthComponents/Register";
import ForgetPassword from "../components/AuthComponents/ForgetPassword";
import OtpValidation from "../components/AuthComponents/OtpValidation";
import MainPortal from "../utilities/MainPortal";
import { useContext } from "react";
import { AUTHCONTEXTAPI } from "../context/AuthContext";
import MainUserLayout from "../layouts/User/MainUserLayout";
import UserProfile from "../layouts/User/UserProfile";
import UpdateUserProfile from "../layouts/User/UpdateUserProfile";
import UpdateProfilePicture from "../layouts/User/UpdateProfilePicture";
import UserChangePassword from "../layouts/User/UserChangePassword";
import FavouriteTemplates from "../layouts/User/FavouriteTemplates";
import MyProjects from "../layouts/User/MyProjects";
import DeleteAccount from "../layouts/User/DeleteAccount";

let myRoutes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />,
      },

      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "forget_password",
        element: <ForgetPassword />,
      },
      {
        path: "otp_validation",
        element: <OtpValidation />,
      },
    ],
  },

  // ? User routess

  {
    path: "/user_profile",
    element: <MainUserLayout />,
    children: [
      {
        index: true,
        element: <UserProfile />,
      },

      {
        path: "update_profile",
        element: <UpdateUserProfile />,
      },
      {
        path: "update_profile_picture",
        element: <UpdateProfilePicture />,
      },
      {
        path: "change_password",
        element: <UserChangePassword />,
      },
      {
        path: "favourite_templates",
        element: <FavouriteTemplates />,
      },
      {
        path: "my_projects",
        element: <MyProjects />,
      },
      {
        path: "user_delete_account",
        element: <DeleteAccount />,
      },
      {
        path: "forget_password",
        element: <ForgetPassword />,
      },
    ],
  },

  {
    path: "*",
    element: <PageNotFound />,
  },
]);

export default myRoutes;
