import React, { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import MobileView from "./MobileView";
import { RxCross2 } from "react-icons/rx";

const HamBurger = () => {
  let [mobileMenuVisible, setMobileMenuVisible] = useState(false);
  return (
    <div className="text-2xl sm:hidden block">
      <div
        onClick={() => setMobileMenuVisible(!mobileMenuVisible)}
        className={`transition-all duration-400 ease-in-out ${mobileMenuVisible ? "rotate-180 scale-110" : "rotate-0 scale-100"}`}
      >
        {mobileMenuVisible ? <RxCross2 /> : <GiHamburgerMenu />}
      </div>
      {mobileMenuVisible && <MobileView />}
    </div>
  );
};

export default HamBurger;
