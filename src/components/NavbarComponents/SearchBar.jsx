import React from "react";
import { IoSearch } from "react-icons/io5";

const SearchBar = () => {
  return (
    <div className="h-[42px] border sm:w-[25%] w-[45%] rounded-full px-3 flex items-center justify-between border-2 border-(--border-accent)">
      <input
        className=" outline-0 w-[90%] h-full"
        placeholder="search here..."
      />
      <IoSearch className="text-2xl text-(--border-accent)" />
    </div>
  );
};

export default SearchBar;
