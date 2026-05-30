import React from "react";

const Spinner = () => {
  return (
    <section className="h-[100vh] w-[100vw] fixed top-0 left-0 z-5000 flex justify-center items-center bg-[#00000070]">
      <article className="h-[150px] w-[150px] border-10 rounded-full border-l-transparent border-r-transparent border-white animate-spin">
        <article className="h-[130px] w-[130px] border-10 rounded-full border-l-transparent border-r-transparent border-(--accent-color) animate-spin "></article>
      </article>
    </section>
  );
};

export default Spinner;
