import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const years = ["First", "Second", "Third", "Fourth"];
const departments = ["CSE", "IT", "ECE", "EEE", "MECH", "CIVIL"];
const semesters = ["First", "Second"];

const AdminManageTimeTable = () => {
  const [timetables, setTimetables] = useState([]);
  const [filteredTimetable, setFilteredTimetable] = useState(null);
  const [editableTimetable, setEditableTimetable] = useState(null);
  const [showTimetablePage, setShowTimetablePage] = useState(false);
  const [searchParams, setSearchParams] = useState({
    year: "",
    department: "",
    semester: "",
  });
  const [showConfirm, setShowConfirm] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    fetchTimetables();
  }, []);

  const fetchTimetables = async () => {
    try {
      const response = await axios.get("http://localhost:4000/api/get-timetable");
      setTimetables(response.data);
    } catch (error) {
      console.error("Error fetching timetables:", error);
      toast.error("Failed to fetch timetables.");
    }
  };

  const handleSearch = () => {
    const result = timetables.filter(
      (tt) =>
        (!searchParams.year || tt.year === searchParams.year.toLowerCase()) &&
        (!searchParams.department || tt.department === searchParams.department) &&
        (!searchParams.semester || tt.semester === searchParams.semester.toLowerCase())
    );
    setFilteredTimetable(result);
    setEditableTimetable(null);
  };

  const handleEdit = async (updatedTimetable) => {
    try {
      await axios.put(`http://localhost:4000/api/edit-timetable`, updatedTimetable);
      setSuccessMessage("Timetable updated successfully!");
      toast.success("Timetable updated successfully!");
      fetchTimetables();
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (error) {
      console.error("Error updating timetable:", error);
      toast.error("Failed to update timetable.");
    }
  };

  const handleAdd = async (payload) => {
    try {
      const response = await axios.post("http://localhost:4000/api/add-timetable", payload);
      setSuccessMessage("Timetable saved successfully!");
      toast.success("Timetable saved successfully!");
      fetchTimetables();
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (error) {
      toast.error("Failed to save timetable.");
      console.error("Error saving timetable:", error);
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 mt-25 bg-white rounded-xl shadow-md">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 border-b pb-4">Manage Timetables</h2>

      {successMessage && (
        <div className="mb-6 p-4 bg-green-100 text-green-700 rounded-lg flex justify-between items-center shadow-sm">
          <span className="font-medium">{successMessage}</span>
          <button
            onClick={() => setSuccessMessage("")}
            className="text-green-700 hover:text-green-900 text-lg"
          >
            ✕
          </button>
        </div>
      )}

      <div className="bg-gray-50 p-6 rounded-lg shadow-sm mb-8">
        <h3 className="text-xl font-semibold mb-4 text-gray-700">Search Timetables</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
            <select
              name="year"
              value={searchParams.year}
              onChange={(e) => setSearchParams({ ...searchParams, year: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select Year</option>
              {years.map((year) => (
                <option key={year} value={year.toLowerCase()}>
                  {year}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
            <select
              name="department"
              value={searchParams.department}
              onChange={(e) => setSearchParams({ ...searchParams, department: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select Department</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Semester</label>
            <select
              name="semester"
              value={searchParams.semester}
              onChange={(e) => setSearchParams({ ...searchParams, semester: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select Semester</option>
              {semesters.map((sem) => (
                <option key={sem} value={sem.toLowerCase()}>
                  {sem}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <button 
              onClick={handleSearch} 
              className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200 shadow-md"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800">Timetable Records</h3>
          <button
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors duration-200 shadow-md flex items-center"
            onClick={() => setShowTimetablePage((prev) => !prev)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            Add New Timetable
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Year</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Semester</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {(filteredTimetable ?? timetables).map((tt, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {tt.year?.charAt(0).toUpperCase() + tt.year?.slice(1)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{tt.department}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {tt.semester?.charAt(0).toUpperCase() + tt.semester?.slice(1)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <button
                      onClick={() => {
                        setEditableTimetable(tt);
                        setShowTimetablePage(false);
                      }}
                      className="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600 transition-colors duration-200 mr-2"
                    >
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {!showTimetablePage && editableTimetable && (
        <TimetableForm
          timetable={editableTimetable}
          onSave={(updatedTimetable) => setShowConfirm({ action: "edit", data: updatedTimetable })}
        />
      )}
      {showTimetablePage && (
        <TimetablePage
          onSave={(payload) => setShowConfirm({ action: "add", data: payload })}
          existingTimetables={timetables}
        />
      )}

      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full">
            <h3 className="text-lg font-semibold mb-4">
              {showConfirm.action === "edit" ? "Update Timetable" : "Add Timetable"} Confirmation
            </h3>
            <p className="mb-6 text-gray-600">
              Are you sure you want to {showConfirm.action === "edit" ? "update" : "add"} this timetable?
            </p>
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setShowConfirm(null)}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (showConfirm.action === "edit") {
                    handleEdit(showConfirm.data);
                  } else {
                    handleAdd(showConfirm.data);
                  }
                  setShowConfirm(null);
                }}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors duration-200"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
};

const TimetableForm = ({ timetable, onSave }) => {
  const [editableTimetable, setEditableTimetable] = useState({ ...timetable });
  const days = ["monday", "tuesday", "wednesday", "thursday", "friday"];

  useEffect(() => {
    setEditableTimetable({ ...timetable });
  }, [timetable]);

  useEffect(() => {
    setEditableTimetable((prev) => ({
      ...prev,
      ...Object.fromEntries(days.map((day) => [day, prev[day] || []]))
    }));
  }, [timetable]);

  const handleSlotChange = (day, index, field, value) => {
    setEditableTimetable((prev) => {
      const updatedDay = [...prev[day]];
      updatedDay[index] = { ...updatedDay[index], [field]: value };
      return { ...prev, [day]: updatedDay };
    });
  };

  const addSlot = (day) => {
    setEditableTimetable((prev) => ({
      ...prev,
      [day]: [...prev[day], { subject: "", faculty: "", facultyEmail: "", time: "" }]
    }));
  };

  const removeSlot = (day, index) => {
    setEditableTimetable((prev) => ({
      ...prev,
      [day]: prev[day].filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    onSave(editableTimetable);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8 border border-gray-200">
      <h3 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">
        Edit Timetable: {timetable.department} - {timetable.year?.charAt(0).toUpperCase() + timetable.year?.slice(1)} Year - Semester {timetable.semester?.charAt(0).toUpperCase() + timetable.semester?.slice(1)}
      </h3>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-1">Semester</label>
        <select
          value={editableTimetable.semester}
          onChange={(e) => setEditableTimetable((prev) => ({ ...prev, semester: e.target.value }))}
          className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="first">First</option>
          <option value="second">Second</option>
        </select>
      </div>

      <form onSubmit={handleSubmit}>
        {days.map((day) => (
          <div key={day} className="mb-8 p-4 bg-gray-50 rounded-lg">
            <h4 className="text-lg font-semibold mb-3 text-gray-700">
              {day.charAt(0).toUpperCase() + day.slice(1)}
            </h4>

            {(editableTimetable[day] || []).map((slot, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-3 items-center">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Subject</label>
                  <input
                    type="text"
                    placeholder="Subject"
                    value={slot.subject}
                    onChange={(e) => handleSlotChange(day, index, "subject", e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Faculty</label>
                  <input
                    type="text"
                    placeholder="Faculty Name"
                    value={slot.faculty}
                    onChange={(e) => handleSlotChange(day, index, "faculty", e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Email</label>
                  <input
                    type="email"
                    placeholder="Faculty Email"
                    value={slot.facultyEmail}
                    onChange={(e) => handleSlotChange(day, index, "facultyEmail", e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Time</label>
                  <input
                    type="text"
                    placeholder="Time (e.g. 10:00 AM)"
                    value={slot.time}
                    onChange={(e) => handleSlotChange(day, index, "time", e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-end h-full">
                  <button
                    type="button"
                    onClick={() => removeSlot(day, index)}
                    className="w-full bg-red-500 text-white px-2 py-2 rounded-md hover:bg-red-600 transition-colors duration-200"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={() => addSlot(day)}
              className="mt-2 bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600 transition-colors duration-200 flex items-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Add Slot
            </button>
          </div>
        ))}

        <div className="flex justify-end mt-6">
          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors duration-200 shadow-md"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

const TimetablePage = ({ onSave, existingTimetables }) => {
  const [year, setYear] = useState("");
  const [semester, setSemester] = useState("");
  const [department, setDepartment] = useState("");
  const [editableTimetable, setEditableTimetable] = useState({
    monday: [],
    tuesday: [],
    wednesday: [],
    thursday: [],
    friday: [],
  });
  const [warningMessage, setWarningMessage] = useState("");
  const days = ["monday", "tuesday", "wednesday", "thursday", "friday"];

  useEffect(() => {
    if (year && department && semester) {
      const exists = existingTimetables.some(
        (tt) =>
          tt.year === year.toLowerCase() &&
          tt.department === department &&
          tt.semester === semester.toLowerCase()
      );
      if (exists) {
        setWarningMessage("A timetable for this year, department, and semester already exists!");
      } else {
        setWarningMessage("");
      }
    } else {
      setWarningMessage("");
    }
  }, [year, department, semester, existingTimetables]);

  const handleSlotChange = (day, index, field, value) => {
    setEditableTimetable((prev) => {
      const updatedDay = [...prev[day]];
      updatedDay[index] = { ...updatedDay[index], [field]: value };
      return { ...prev, [day]: updatedDay };
    });
  };

  const addSlot = (day) => {
    setEditableTimetable((prev) => ({
      ...prev,
      [day]: [...prev[day], { subject: "", faculty: "", facultyEmail: "", time: "" }],
    }));
  };

  const removeSlot = (day, index) => {
    setEditableTimetable((prev) => ({
      ...prev,
      [day]: prev[day].filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      year,
      department,
      semester,
      timetable: editableTimetable,
    };
    onSave(payload);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8 border border-gray-200">
      <h3 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">Create New Timetable</h3>

      {warningMessage && (
        <div className="mb-6 p-4 bg-yellow-100 text-yellow-700 rounded-lg flex justify-between items-center shadow-sm">
          <span className="font-medium">{warningMessage}</span>
          <button
            onClick={() => setWarningMessage("")}
            className="text-yellow-700 hover:text-yellow-900 text-lg"
          >
            ✕
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Year</label>
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select Year</option>
            <option value="first">First</option>
            <option value="second">Second</option>
            <option value="third">Third</option>
            <option value="fourth">Fourth</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select Department</option>
            <option value="CSE">CSE</option>
            <option value="IT">IT</option>
            <option value="ECE">ECE</option>
            <option value="EEE">EEE</option>
            <option value="MECH">MECH</option>
            <option value="CIVIL">CIVIL</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Semester</label>
          <select
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select Semester</option>
            <option value="first">First</option>
            <option value="second">Second</option>
          </select>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        {days.map((day) => (
          <div key={day} className="mb-8 p-4 bg-gray-50 rounded-lg">
            <h4 className="text-lg font-semibold mb-3 text-gray-700">
              {day.charAt(0).toUpperCase() + day.slice(1)}
            </h4>

            {editableTimetable[day].map((slot, index) => (
              <div key={index} className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-3 items-center">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Subject</label>
                  <input
                    type="text"
                    placeholder="Subject"
                    value={slot.subject}
                    onChange={(e) => handleSlotChange(day, index, "subject", e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Faculty</label>
                  <input
                    type="text"
                    placeholder="Faculty Name"
                    value={slot.faculty}
                    onChange={(e) => handleSlotChange(day, index, "faculty", e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Email</label>
                  <input
                    type="email"
                    placeholder="Faculty Email"
                    value={slot.facultyEmail}
                    onChange={(e) => handleSlotChange(day, index, "facultyEmail", e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">Time</label>
                  <input
                    type="text"
                    placeholder="Time (e.g. 10:00 AM)"
                    value={slot.time}
                    onChange={(e) => handleSlotChange(day, index, "time", e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-end h-full">
                  <button
                    type="button"
                    onClick={() => removeSlot(day, index)}
                    className="w-full bg-red-500 text-white px-2 py-2 rounded-md hover:bg-red-600 transition-colors duration-200"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={() => addSlot(day)}
              className="mt-2 bg-blue-500 text-white px-3 py-1 rounded-md hover:bg-blue-600 transition-colors duration-200 flex items-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Add Slot
            </button>
          </div>
        ))}

        <div className="flex justify-end mt-6">
          <button
            type="submit"
            className={`bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition-colors duration-200 shadow-md ${
              warningMessage ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={!!warningMessage}
          >
            Save Timetable
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminManageTimeTable;