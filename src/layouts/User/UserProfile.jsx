import React, { useContext } from "react";
import { AUTHCONTEXTAPI } from "../../context/AuthContext";
import USERNOTFOUNDIMG from "../../Assets/Icons/error1 .png";
import { NavLink } from "react-router-dom";
import { MdEmail } from "react-icons/md";
import {
  FaPhoneAlt,
  FaGithub,
  FaLinkedin,
  FaUserTie,
  FaUserGraduate,
} from "react-icons/fa";
import { BsCalendarDate } from "react-icons/bs";
import { TiUser } from "react-icons/ti";

const UserProfile = () => {
  let { state } = useContext(AUTHCONTEXTAPI);
  const user = state?.isAuthUser;

  return (
    <section className="h-full w-full flex justify-center items-center gap-10 p-6">
      {/* ================= LEFT ASIDE ================= */}
      <aside className="h-[80%] w-[30%] bg-(--secondary-color) rounded-xl shadow-md py-6 px-6 flex flex-col items-center">
        <header className="flex justify-center">
          <img
            className="h-[200px] w-[200px] rounded-full object-cover shadow-lg border-4 border-(--accent-color)"
            src={user?.userImage}
            alt="user"
          />
        </header>

        <main className="mt-6 w-full space-y-3 text-center">
          <h1 className="font-semibold text-(--accent-color) text-[24px]">
            {user?.username || "User Name"}
          </h1>

          <p className="flex justify-center items-center gap-2 text-sm">
            <MdEmail className="text-(--accent-color)" />
            {user?.email || "Not Provided"}
          </p>

          <p className="flex justify-center items-center gap-2 text-sm">
            <FaPhoneAlt className="text-(--accent-color)" />
            {user?.PhoneNo || "Not Provided"}
          </p>

          {/* 🔥 Social Links */}
          <div className="flex justify-center gap-4 pt-2">
            {user?.githubLink && (
              <a href={user.githubLink} target="_blank">
                <FaGithub className="text-xl text-(--accent-color) hover:scale-110 transition" />
              </a>
            )}

            {user?.linkedIn && (
              <a href={user.linkedIn} target="_blank">
                <FaLinkedin className="text-xl text-(--accent-color) hover:scale-110 transition" />
              </a>
            )}
          </div>

          {user?.professionalSummary && (
            <p className="text-xs opacity-80 mt-4 border-t border-gray-500 pt-3">
              {user.professionalSummary}
            </p>
          )}
        </main>
      </aside>

      {/* ================= RIGHT ASIDE ================= */}
      <aside className="w-[40%] h-[80%] flex flex-col justify-between">
        {user?.PhoneNo ? (
          <>
            {/* ===== TOP: BASIC INFO ===== */}
            <div className="h-[46%] bg-(--secondary-color) rounded-xl shadow-md p-4">
              <h2 className="text-[22px] font-semibold  text-(--accent-color) mb-4 flex items-center gap-3">
                <FaUserTie /> Basic Details
              </h2>

              <div className="flex gap-2 flex-wrap text-[14px]">
                {/* DOB */}
                <div className="flex items-center gap-2 bg-white/5 hover:bg-white/10 transition p-3 rounded-lg border border-white/10">
                  <BsCalendarDate className="text-(--accent-color) text-lg" />
                  <div>
                    <p className="text-xs opacity-70">Date of Birth</p>
                    <p className="font-medium">{user?.dob || "Not Provided"}</p>
                  </div>
                </div>

                {/* Gender */}
                <div className="flex items-center gap-2 bg-white/5 hover:bg-white/10 transition p-3 rounded-lg border border-white/10">
                  <TiUser className="text-(--accent-color) text-lg" />
                  <div>
                    <p className="text-xs opacity-70">Gender</p>
                    <p className="font-medium capitalize">
                      {user?.gender || "Not Provided"}
                    </p>
                  </div>
                </div>

                {/* City */}
                <div className="flex items-center gap-2 bg-white/5 hover:bg-white/10 transition p-3 rounded-lg border border-white/10">
                  <span className="text-(--accent-color) text-lg">📍</span>
                  <div>
                    <p className="text-xs opacity-70">City</p>
                    <p className="font-medium">
                      {user?.address?.city || "Not Provided"}
                    </p>
                  </div>
                </div>
              </div>

              {/* ✅ Complete Address — full width */}
              <div className="w-full flex items-start gap-2 bg-white/5 hover:bg-white/10 transition p-3 rounded-lg border border-white/10">
                <span className="text-(--accent-color) text-lg mt-1">🏠</span>
                <div>
                  <p className="text-xs opacity-70">Complete Address</p>
                  <p className="font-medium leading-snug">
                    {user?.address?.completeAddress || "Not Provided"}
                  </p>
                </div>
              </div>
            </div>
            {/* ===== BOTTOM: EDUCATION ===== */}
            <div className="h-[46%] bg-(--secondary-color) rounded-xl shadow-md p-5 overflow-auto">
              <h2 className="text-[22px] font-semibold text-(--accent-color) mb-1 flex items-center gap-3">
                <FaUserGraduate /> Education & Experience
              </h2>

              {/* ================= EDUCATION ================= */}
              <article className="flex items-center">
                {" "}
                <div className="space-y-4 text-sm">
                  <p className="text-xs uppercase tracking-wide opacity-60">
                    🎓 Education
                  </p>

                  {user?.eduction?.degree?.degreeName && (
                    <div className="border-l-2 border-(--accent-color) pl-3">
                      <h3 className="font-semibold">
                        🎓 {user.eduction.degree.degreeName}
                      </h3>
                      <p className="opacity-80">
                        {user.eduction.degree.university}
                      </p>
                      <span className="text-xs opacity-60">
                        YOP: {user.eduction.degree.degreeYop}
                      </span>
                    </div>
                  )}

                  {user?.eduction?.intermediate?.interBoard && (
                    <div className="border-l-2 border-(--accent-color) pl-3">
                      <h3 className="font-semibold">🏫 Intermediate</h3>
                      <p className="opacity-80">
                        {user.eduction.intermediate.interBoard}
                      </p>
                      <span className="text-xs opacity-60">
                        YOP: {user.eduction.intermediate.interYop}
                      </span>
                    </div>
                  )}

                  {user?.eduction?.highSchool?.highSchoolBoard && (
                    <div className="border-l-2 border-(--accent-color) pl-3">
                      <h3 className="font-semibold">🏫 High School</h3>
                      <p className="opacity-80">
                        {user.eduction.highSchool.highSchoolBoard}
                      </p>
                      <span className="text-xs opacity-60">
                        YOP: {user.eduction.highSchool.highSchoolYop}
                      </span>
                    </div>
                  )}
                </div>
                {/* ================= EXPERIENCE ================= */}
                <div className="mt-6 space-y-4 text-sm">
                  <p className="text-xs uppercase tracking-wide opacity-60">
                    💼 Experience
                  </p>

                  {user?.experience?.length > 0 &&
                  user.experience[0]?.companyName ? (
                    user.experience.map((exp, index) => (
                      <div
                        key={index}
                        className="border-l-2 border-(--accent-color) pl-3"
                      >
                        <h3 className="font-semibold">
                          {exp.role || "Role Not Provided"}
                        </h3>

                        <p className="opacity-80">
                          {exp.companyName || "Company Not Provided"}
                        </p>

                        <span className="text-xs opacity-60 block">
                          {exp.dateOfJoin || "—"} →{" "}
                          {exp.dateOfRelease || "Present"}
                        </span>

                        {exp.description && (
                          <p className="text-xs opacity-70 mt-1">
                            {exp.description}
                          </p>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-xs opacity-50">
                      No experience added yet
                    </p>
                  )}
                </div>
              </article>
            </div>
          </>
        ) : (
          /* ===== PROFILE INCOMPLETE ===== */
          <div className="h-[100%] w-full bg-(--secondary-color) rounded-lg shadow-md flex flex-col items-center gap-3">
            <header className="h-[15%] bg-(--accent-color) w-full text-(--text-accent) text-center content-center rounded-t-lg">
              <h1 className="font-semibold text-[24px]">
                Complete Your Profile
              </h1>
            </header>

            <main className="h-[65%]">
              <img className="h-[100%]" src={USERNOTFOUNDIMG} />
            </main>

            <footer>
              <NavLink
                to={"update_profile"}
                className="bg-(--accent-color) text-(--text-accent) px-15 py-2 rounded-md font-semibold"
              >
                Update Profile
              </NavLink>
            </footer>
          </div>
        )}
      </aside>
    </section>
  );
};

export default UserProfile;
