import React from "react";
import { Link, Outlet } from "react-router-dom";
import ChatPopup from "../../ChatBot/ChatPopup";

const Election = () => {
  const userType = localStorage.getItem("role");
  console.log(userType);

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 px-6 pt-20 py-8">
      <h2 className="text-3xl font-bold mb-10 text-center">Election</h2>

      {userType === "admin" && (
        <nav className="flex flex-wrap justify-center gap-4 mb-12">
          <Link
            to="create"
            className="bg-blue-600 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-700 transition"
          >
            Create Election
          </Link>
          <Link
            to="update"
            className="bg-indigo-600 text-white px-4 py-2 rounded-xl shadow hover:bg-indigo-700 transition"
          >
            Update Election
          </Link>
          <Link
            to="live"
            className="bg-green-600 text-white px-4 py-2 rounded-xl shadow hover:bg-green-700 transition"
          >
            Live Election
          </Link>
          <Link
            to="result"
            className="bg-purple-600 text-white px-4 py-2 rounded-xl shadow hover:bg-purple-700 transition"
          >
            Election Results
          </Link>
          {/* <Link
            to="announcements"
            className="bg-yellow-600 text-white px-4 py-2 rounded-xl shadow hover:bg-yellow-700 transition"
          >
            Announcement
          </Link> */}
          <Link
            to="updateCandidates"
            className="bg-red-600 text-white px-4 py-2 rounded-xl shadow hover:bg-red-700 transition"
          >
            Update Candidates
          </Link>
          <Link
            to="end"
            className="bg-gray-800 text-white px-4 py-2 rounded-xl shadow hover:bg-gray-900 transition"
          >
            End Election
          </Link>
        </nav>
      )}

      {userType === "student" && (
        <nav className="flex flex-wrap justify-center gap-4 mb-12">
          <Link
            to="register"
            className="bg-blue-500 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-600 transition"
          >
            Register For Candidates
          </Link>
          <Link
            to="live"
            className="bg-green-500 text-white px-4 py-2 rounded-xl shadow hover:bg-green-600 transition"
          >
            Live Election
          </Link>
          <Link
            to="result"
            className="bg-purple-500 text-white px-4 py-2 rounded-xl shadow hover:bg-purple-600 transition"
          >
            Election Results
          </Link>
          <Link
            to="vote"
            className="bg-teal-500 text-white px-4 py-2 rounded-xl shadow hover:bg-teal-600 transition"
          >
            Vote
          </Link>
        </nav>
      )}

      <div className="mt-4">
        <Outlet />
      </div>
      <ChatPopup/>
    </div>
  );
};

export default Election;
