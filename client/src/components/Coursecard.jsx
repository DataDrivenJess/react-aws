import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
const Coursecard = ({course}) => {
  const {user} = useAuth();
  return (
    <>
      <div className="bg-white rounded-lg shadow p-5 mt-5 hover:shadow-xl transition">
        {course.image && (
          <img
            src={`http://localhost:5600/uploads/${course.image}`}
            alt="img"
            className="w-full h-48 object-cover rounded mb-4"
          />
        )}

        {course.video && (
          <video
            src={`http://localhost:5600/uploads/${course.video}`}
            className="w-full h-48  rounded mb-4"
            controls
          />
        )}
        <h2 className="text-2xl font-bold mb-2">{course.title}</h2>
        <h3 className="text-green-600 text-xl font-semibold mb-4">
          ₹ {course.price}
        </h3>
        <div className="flex flex-wrap gap-3">
          <Link
            to={`/view/${course._id}`}
            className="bg-yellow-500 text-white px-3 py-2 rounded"
          >
            View
          </Link>
          {user?.role === "admin" && (
            <>
              <Link
                to={`/edit/${course._id}`}
                className="bg-red-500 text-white px-3 py-2 rounded"
              >
                Edit
              </Link>
            </>
          )}
        </div>
      </div>
    </>
  );
}

export default Coursecard