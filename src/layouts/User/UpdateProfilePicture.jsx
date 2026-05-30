import React, { useContext, useState } from "react";
import { AUTHCONTEXTAPI } from "../../context/AuthContext";
import toast from "react-hot-toast";
import axios from "axios";
import Spinner from "../../utilities/Spinner";
import { useNavigate } from "react-router-dom";

const UpdateProfilePicture = () => {
  let { state, getAllUsersFromDb } = useContext(AUTHCONTEXTAPI);

  let [previewImage, setPreviewImage] = useState(null);
  let [selectedImage, setSelectedImage] = useState(null);

  let [isLoading, setIsLoading] = useState(false);

  let navigate = useNavigate();
  let handleChange = (e) => {
    let file = e.target.files[0];

    if (file.type.includes("image")) {
      let url = URL.createObjectURL(file);

      console.log(url);
      setPreviewImage(url);
      setSelectedImage(file);
    } else {
      toast.error("Please select valid image");
    }
  };

  let handleSubmit = async (e) => {
    e.preventDefault();

    let formData = new FormData();
    formData.append("file", selectedImage);
    formData.append("upload_preset", "my_resume_builder");

    if (selectedImage) {
      try {
        setIsLoading(true);
        let { data } = await axios.post(
          "https://api.cloudinary.com/v1_1/dasa3kzyf/image/upload",
          formData,
        );

        await axios.patch(
          `http://localhost:5000/all_users/${state?.isAuthUser?.id}`,
          { userImage: data.url },
        );
        getAllUsersFromDb();

        toast.success("Image Updated successfully");
        navigate("/user_profile");
      } catch (error) {
        toast.error("Upload Profile picture failed");

        console.log("profile picture", error);
      } finally {
        setIsLoading(false);
      }
    } else {
      toast.error("Please select image");
    }
  };
  return (
    <section className="h-[520px] w-[400px] bg-(--secondary-color) rounded-md flex flex-col items-center gap-6">
      <header className="h-[15%] w-full bg-(--accent-color) text-(--text-accent) text-[22px] font-semibold text-center content-center rounded-t-md">
        <h1>Update Profile Picture</h1>
      </header>
      <main className=" flex flex-col items-center gap-6 px-6">
        <picture>
          <img
            src={previewImage ? previewImage : state?.isAuthUser?.userImage}
            className="border h-[250px] w-[250px] rounded-full border-2 border-(--border-accent)"
          />
        </picture>
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <input
            accept=".jpg, .jpeg, image/jpeg,.png"
            onChange={handleChange}
            type="file"
            className="border px-2 py-1 border-2 border-(--border-accent) rounded-md w-full file:bg-(--accent-color) file:text-(--text-accent) file:py-1 file:px-4 file:rounded-md"
          />

          <button className="bg-(--accent-color) w-full text-(--text-accent) py-2 rounded-md font-semibold">
            Upload
          </button>
        </form>
      </main>
      {isLoading && <Spinner />}
    </section>
  );
};

export default UpdateProfilePicture;
