import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Addcourse = () => {
  const navigate = useNavigate();
  const { token } = useAuth();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);
  const [video, setVideo] = useState(null);

  const hs = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("price", price);
    formData.append("image", image);
    formData.append("video", video);

    try {
      const res = await axios.post(
        "http://localhost:5600/api/courses",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert(res.data.message);
      navigate("/");
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Course add failed");
    }
  };

  return (
    <div className="flex justify-center items-center mt-10">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-center mb-6">Add Course</h2>

        <form onSubmit={hs}>
          <div className="mb-4">
            <label className="block mb-2">Course Title</label>
            <input
              type="text"
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border p-3 rounded"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2">Course Price</label>
            <input
              type="number"
              onChange={(e) => setPrice(e.target.value)}
              className="w-full border p-3 rounded"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2">Course Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
              className="w-full border p-3 rounded"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2">Course Video</label>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => setVideo(e.target.files[0])}
              className="w-full border p-3 rounded"
              required
            />
          </div>

          <button className="w-full bg-blue-600 text-white py-3 rounded">
            Add Course
          </button>
        </form>
      </div>
    </div>
  );
};

export default Addcourse;
