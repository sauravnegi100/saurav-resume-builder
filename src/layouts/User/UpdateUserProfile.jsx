import { useState } from "react";
import { FaGreaterThan, FaLessThan, FaMinus, FaPlus } from "react-icons/fa";

const UpdateUserProfile = () => {
  let [currentPage, setCurrentPage] = useState(1);
  let [AddDiploma, setAddDiploma] = useState(false);

  let initialExperienceState = {
    companyName: "",
    monthsOfExperience: "",
    jobDescription: "",
  };

  let [ExperienceState, setExperienceState] = useState([]);

  let handleAddExperience = () => {
    setExperienceState([...ExperienceState, initialExperienceState]);
  };

  // ? let handle delete experience

  let handleRemoveExp = (ind) => {
    
    let allExp = [...ExperienceState];

    setExperienceState(allExp?.filter((exp,index) => {
      return index != ind;
    }))
  }

  return (
    <section className="">
      <article className=" w-[750px] rounded-md bg-(--secondary-color)">
        <header className="bg-(--accent-color) h-[80px] text-(--text-accent) content-center text-center font-semibold text-[24px] rounded-t-md">
          {currentPage == 1 && <h1>Update Personal Info</h1>}
          {currentPage == 2 && <h1>Educational Info</h1>}
          {currentPage == 3 && <h1>Resume Info</h1>}
        </header>
        <main className=" p-8 ">
          <form className="flex flex-wrap justify-between gap-3">
            {currentPage == 1 && (
              <>
                {/* ? First page content */}
                <div className="flex flex-col gap-1 w-[47%] ">
                  <label>Username</label>
                  <input
                    className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                    placeholder="Enter Your name"
                  />
                </div>
                <div className="flex flex-col gap-1 w-[47%] ">
                  <label>Email</label>
                  <input
                    className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                    placeholder="Enter Your email"
                  />
                </div>
                <div className="flex flex-col gap-1 w-[47%] ">
                  <label>Contact</label>
                  <input
                    className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                    placeholder="Enter Mobile Number"
                  />
                </div>
                <div className="flex flex-col gap-1 w-[47%] ">
                  <label>Dob</label>
                  <input
                    className="border-2  border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                    type="date"
                  />
                </div>

                {/* ? gender */}
                <div className="flex flex-col gap-1 w-[47%] ">
                  <label>Gender</label>
                  <div className="flex gap-4 border-2 border-(--border-accent) py-1.5 px-2 rounded-md">
                    <div className="flex  gap-2">
                      <label>Male</label>
                      <input
                        className="border-2  border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                        type="radio"
                      />
                    </div>
                    <div className="flex  gap-2">
                      <label>Female</label>
                      <input
                        className="border-2  border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                        type="radio"
                      />
                    </div>
                    <div className="flex  gap-2">
                      <label>Others</label>
                      <input
                        className="border-2  border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                        type="radio"
                      />
                    </div>
                  </div>
                </div>

                {/* ? city */}
                <div className="flex flex-col gap-1 w-[47%] ">
                  <label>City</label>
                  <input
                    className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                    placeholder="Enter Your city"
                  />
                </div>

                {/* ? State */}
                <div className="flex flex-col gap-1 w-[47%] ">
                  <label>State</label>
                  <input
                    className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                    placeholder="Enter Your State"
                  />
                </div>

                {/* ? Country */}

                <div className="flex flex-col gap-1 w-[47%] ">
                  <label>Country</label>
                  <input
                    className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                    placeholder="Enter Your  Country"
                  />
                </div>

                <div className="flex flex-col gap-1 w-[100%] ">
                  <label>Complete Address</label>
                  <textarea
                    className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2 h-[80px]"
                    placeholder="Enter Your  Complete Address"
                  />
                </div>

                {/* {"first page content ends here"} */}
              </>
            )}

            {currentPage == 2 && (
              <>
                {/* ? Second Page Content Eductional Content Starts here */}
                <article className=" w-full flex flex-col gap-4 ">
                  <div className="h-[180px]  ">
                    <header>
                      <h1 className="text-(--accent-color) text-[18px] font-semibold my-1">
                        Degree
                      </h1>
                    </header>
                    <main className="flex flex-wrap  justify-between gap-3">
                      <div className="flex flex-col gap-1 w-[47%] ">
                        <label>University</label>
                        <input
                          className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                          placeholder="Enter Your  University"
                        />
                      </div>
                      <div className="flex flex-col gap-1 w-[47%] ">
                        <label>Course</label>
                        <input
                          className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                          placeholder="Enter Your  Course"
                        />
                      </div>
                      <div className="flex flex-col gap-1 w-[47%] ">
                        <label>Percentage</label>
                        <input
                          className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                          placeholder="Enter Your  Percentage"
                        />
                      </div>
                      <div className="flex flex-col gap-1 w-[47%] ">
                        <label>Year of Passout</label>
                        <input
                          className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                          placeholder="Enter Your  YOP"
                        />
                      </div>
                    </main>
                  </div>

                  {/* ? Intermediate */}

                  <div>
                    <header>
                      <h1 className="text-(--accent-color) text-[18px] font-semibold my-1">
                        Intermediate
                      </h1>
                    </header>
                    <main className="flex flex-wrap justify-between">
                      <div className="flex flex-col gap-1 w-[47%] ">
                        <label>Percentage</label>
                        <input
                          className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                          placeholder="Enter Your  Percentage"
                        />
                      </div>
                      <div className="flex flex-col gap-1 w-[47%] ">
                        <label>Year of Passout</label>
                        <input
                          className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                          placeholder="Enter Your  YOP"
                        />
                      </div>
                    </main>
                  </div>

                  {/* ? High School */}

                  <div>
                    <header>
                      <h1 className="text-(--accent-color) text-[18px] font-semibold my-1">
                        High School
                      </h1>
                    </header>
                    <main className="flex flex-wrap justify-between">
                      <div className="flex flex-col gap-1 w-[47%] ">
                        <label>Percentage</label>
                        <input
                          className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                          placeholder="Enter Your  Percentage"
                        />
                      </div>
                      <div className="flex flex-col gap-1 w-[47%] ">
                        <label>Year of Passout</label>
                        <input
                          className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                          placeholder="Enter Your  YOP"
                        />
                      </div>
                    </main>
                  </div>
                  <div className="  ">
                    <div className="w-[180px] px-2 py-1 bg-(--accent-color) text-(--text-accent) rounded-md">
                      <div
                        onClick={() => {
                          setAddDiploma(!AddDiploma);
                        }}
                        className="flex items-center gap-1 cursor-pointer"
                      >
                        {AddDiploma ? (
                          <>
                            {" "}
                            Remove Diploma
                            <span className="text-[14px]">
                              <FaMinus></FaMinus>
                            </span>
                          </>
                        ) : (
                          <>
                            {" "}
                            Add Diploma
                            <span className="text-[14px]">
                              <FaPlus></FaPlus>
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                    {AddDiploma && (
                      <section className="flex flex-wrap justify-between">
                        <div className="flex flex-col gap-1 w-[47%] ">
                          <label>University</label>
                          <input
                            className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                            placeholder="Enter Your  University"
                          />
                        </div>
                        <div className="flex flex-col gap-1 w-[47%] ">
                          <label>Course</label>
                          <input
                            className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                            placeholder="Enter Your  Course"
                          />
                        </div>
                        <div className="flex flex-col gap-1 w-[47%] ">
                          <label>Percentage</label>
                          <input
                            className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                            placeholder="Enter Your  Percentage"
                          />
                        </div>
                        <div className="flex flex-col gap-1 w-[47%] ">
                          <label>Year of Passout</label>
                          <input
                            className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                            placeholder="Enter Your  YOP"
                          />
                        </div>
                      </section>
                    )}
                  </div>
                </article>

                {/* ? Second Page Content Eductional Content */}
              </>
            )}

            {/* ? Current page 3 resume Info starts here */}

            {currentPage == 3 && (
              <main className="  w-full">
                {/* ? Git Linked */}
                <div className="flex justify-between">
                  <div className="flex flex-col gap-1 w-[47%] ">
                    <label>Github Link</label>
                    <input
                      className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                      placeholder="https://www.github.com"
                    />
                  </div>
                  <div className="flex flex-col gap-1 w-[47%] ">
                    <label>Linked in</label>
                    <input
                      className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                      placeholder="https://www.linkedIn.com"
                    />
                  </div>
                </div>

                {/* ? Add Experience */}
                <article className="mt-4 ">
                  <header className="  flex justify-end  ">
                    <div
                      onClick={handleAddExperience}
                      className=" cursor-pointer py-1 text-(--text-accent) bg-(--accent-color) px-3 rounded-md"
                    >
                      Add Experience
                    </div>
                  </header>
                  <main className=" py-2">
                    {ExperienceState?.map((exp, ind) => {
                      return (
                        <div className=" my-2 border-2 border-(--border-accent) rounded-md p-2 flex flex-wrap gap-3 justify-between">
                          <div className="flex flex-col gap-1 w-[47%] ">
                            <label>Company name</label>
                            <input
                              className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                              placeholder="Enter Your company name"
                            />
                          </div>
                          <div className="flex flex-col gap-1 w-[47%] ">
                            <label>Experience in months</label>
                            <input
                              className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                              placeholder="Eg : 10"
                            />
                          </div>
                          <div className="flex flex-col gap-1 w-[100%] ">
                            <label>Job Description</label>
                            <textarea
                              className="border-2 border-(--border-accent) outline-0 py-1.5 rounded-md px-2"
                              placeholder="Eg : Working as a Frontend developer"
                            />
                          </div>
                          <div onClick={()=>handleRemoveExp(ind)} className="w-full flex justify-end cursor-pointer">
                            <span className="bg-red-600 text-(--text-accent) px-3 py-1 rounded-md">
                              Remove
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </main>
                </article>
              </main>
            )}
            {/* ? Current page 3 resume Info Ends  here */}
          </form>
        </main>
      </article>
      <footer className="h-[65px] flex gap-2 items-center justify-center">
        {currentPage > 1 && (
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            className="mr-4 cursor-pointer hover:text-(--accent-color)"
          >
            <FaLessThan />
          </button>
        )}
        {Array(4)
          .fill(0)
          .map((el, ind) => {
            return (
              <button
                onClick={() => setCurrentPage(ind + 1)}
                className={`cursor-pointer  h-[35px] w-[35px]   text-[18px] rounded-full ${currentPage == ind + 1 ? "bg-(--accent-color) text-(--text-accent)" : "bg-(--secondary-color) text-(--text-accent2)"}`}
              >
                {ind + 1}
              </button>
            );
          })}

        {currentPage < 4 && (
          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            className="ml-4 cursor-pointer hover:text-(--accent-color) "
          >
            <FaGreaterThan />
          </button>
        )}
      </footer>
    </section>
  );
};

export default UpdateUserProfile;
