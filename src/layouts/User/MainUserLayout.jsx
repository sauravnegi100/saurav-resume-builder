import React from "react";
import MainNavbarConatiner from "../../components/NavbarComponents/MainNavbarConatiner";
import { Outlet } from "react-router-dom";
import UserSidebar from "./UserSidebar";
import { Toaster } from "react-hot-toast";

const MainUserLayout = () => {
  return (
    <section>
      <Toaster />
      <MainNavbarConatiner />
      <section className=" flex">
        <aside className="w-[16%] sticky top-[70px] h-full bg-(--secondary-color) px-8 py-12">
          <UserSidebar />
        </aside>
        <aside className="w-[84%] min-h-full bg-(--primary-color) flex justify-center items-center">
          <Outlet />
        </aside>
      </section>
    </section>
  );
};

export default MainUserLayout;
