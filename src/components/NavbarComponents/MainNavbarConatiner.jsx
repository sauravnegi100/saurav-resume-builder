import React from "react";
import Logo from "./Logo";
import SearchBar from "./SearchBar";
import Menu from "./Menu";
import AuthMenu from "./AuthMenu";
import HamBurger from "./HamBurger";


const MainNavbarConatiner = () => {
  return (
    <section className="h-17.5 w-full bg-(--secondary-color) sticky top-0 shadow-md z-1000">
      <nav className="h-full  w-[95%] m-auto flex items-center justify-between">
        <Logo />
        <SearchBar />
        <Menu />
        <AuthMenu />
        <HamBurger />
      
      </nav>
    </section>
  );
};

export default MainNavbarConatiner;
