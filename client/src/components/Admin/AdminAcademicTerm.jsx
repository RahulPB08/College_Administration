import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast, ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";

const AdminAcademicTerm = () => {
  const [semester, setSemester] = useState(null);
  const [form, setForm] = useState({ startDate: "", endDate: "" });
  const [calendar, setCalendar] = useState([]);
  const [events, setEvents] = useState({});
  const [isSemesterActive, setIsSemesterActive] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showConfirm, setShowConfirm] = useState(null);
  const [viewMode, setViewMode] = useState("month"); // 'month' or 'list'

  useEffect(() => {
    fetchSemesterData();
  }, []);

  const fetchSemesterData = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/getCurrentSemester");
      if (res.data.semester) {
        setSemester(res.data.semester);
        setForm({
          startDate: res.data.semester.startDate,
          endDate: res.data.semester.endDate
        });
        setCalendar(res.data.semester.calendar);
        
        const eventMap = res.data.semester.calendar.reduce((acc, event) => {
          acc[event.date] = { description: event.description, type: event.type };
          return acc;
        }, {});
        setEvents(eventMap);

        setIsSemesterActive(res.data.semester.isActive);
      }
    } catch (err) {
      console.error("Error fetching semester:", err);
      toast.error("Failed to fetch semester data");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === "startDate") {
      const today = new Date().toISOString().split("T")[0];
      if (value < today) {
        toast.warning("Start date cannot be before today!");
        return;
      }
      const start = new Date(value);
      const end = new Date(start.setMonth(start.getMonth() + 6));
      setForm({
        startDate: value,
        endDate: end.toISOString().split("T")[0]
      });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const generateCalendar = () => {
    if (!form.startDate || !form.endDate) {
      toast.warning("Please select both start and end dates");
      return;
    }
    
    let start = new Date(form.startDate);
    let end = new Date(form.endDate);
    let dates = [];
    let newEvents = {};

    while (start <= end) {
      const dateStr = start.toISOString().split("T")[0];
      const isWeekend = start.getDay() === 0 || start.getDay() === 6;
      dates.push({
        date: dateStr,
        description: "",
        type: isWeekend ? "holiday" : "normal"
      });
      newEvents[dateStr] = {
        description: "",
        type: isWeekend ? "holiday" : "normal"
      };
      start.setDate(start.getDate() + 1);
    }

    setCalendar(dates);
    setEvents(newEvents);
    toast.success("Calendar generated successfully");
  };

  const startSemester = async () => {
    try {
      const res = await axios.post("http://localhost:4000/api/startSemester", {
        ...form,
        calendar,
        events
      });
      toast.success("Semester started successfully!");
      setSemester(res.data.semester);
      setIsSemesterActive(true);
      fetchSemesterData();
    } catch (err) {
      console.error("Error starting semester:", err);
      toast.error("Failed to start semester");
    }
  };

  const updateSemester = async () => {
    try {
      const res = await axios.put("http://localhost:4000/api/updateSemester", {
        ...form,
        events,
        calendar: calendar.map(date => ({
          date: date.date,
          description: events[date.date]?.description || "",
          type: events[date.date]?.type || "normal",
        }))
      });
      toast.success("Semester updated successfully!");
      setSemester(res.data.semester);
      setIsEditing(false);
    } catch (err) {
      console.error("Error updating semester:", err);
      toast.error("Failed to update semester");
    }
  };

  const endSemester = async () => {
    try {
      await axios.post("http://localhost:4000/api/endSemester", { isYearDone: showConfirm === "endSemester" });
      toast.success("Semester ended successfully!");
      setIsSemesterActive(false);
      setSemester(null);
      setForm({ startDate: "", endDate: "" });
      setCalendar([]);
      setEvents({});
    } catch (err) {
      console.error("Error ending semester:", err);
      toast.error("Failed to end semester");
    }
  };

  const handleEventChange = (date, field, value) => {
    setEvents((prev) => ({
      ...prev,
      [date]: {
        ...prev[date],
        [field]: value,
      },
    }));
  };

  const toggleEventType = (date, type) => {
    setEvents((prev) => ({
      ...prev,
      [date]: {
        ...prev[date],
        type: type || "normal",
      },
    }));
  };

  const handleConfirm = (action) => {
    if (action === "startSemester") startSemester();
    else if (action === "updateSemester") updateSemester();
    else if (action === "endSemester") endSemester();
    setShowConfirm(null);
  };

  // Group calendar by month
  const groupByMonth = () => {
    const months = {};
    calendar.forEach(day => {
      const date = new Date(day.date);
      const monthYear = `${date.toLocaleString('default', { month: 'long' })} ${date.getFullYear()}`;
      
      if (!months[monthYear]) {
        months[monthYear] = [];
      }
      months[monthYear].push(day);
    });
    return months;
  };

  const monthGroups = groupByMonth();

  return (
    <div className="min-h-screen bg-gray-50 pt-30 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to- p-6 text-white">
          <h1 className="text-3xl text-black font-bold">Academic Term Management</h1>
          <p className="mt-2 opacity-90 text-black">
            {isSemesterActive 
              ? "Manage your current academic semester" 
              : "Set up a new academic semester"}
          </p>
        </div>

        {/* Main Content */}
        <div className="p-6">
          {/* Semester Control Section */}
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6 border border-gray-100">
            {!isSemesterActive ? (
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                  <span className="bg-blue-100 text-blue-800 p-2 rounded-full mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  </span>
                  Start New Semester
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                    <input
                      type="date"
                      name="startDate"
                      value={form.startDate}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                    <input
                      type="date"
                      name="endDate"
                      value={form.endDate}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
                      disabled
                    />
                  </div>
                  <div className="flex items-end">
                    <button
                      onClick={generateCalendar}
                      className="w-full bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-4 rounded-lg transition duration-200 flex items-center justify-center"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      Generate Calendar
                    </button>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    onClick={() => setShowConfirm("startSemester")}
                    disabled={!calendar.length}
                    className={`px-6 py-2 rounded-lg font-medium text-white transition duration-200 flex items-center ${!calendar.length ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                    </svg>
                    Start Semester
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                  <span className="bg-green-100 text-green-800 p-2 rounded-full mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </span>
                  Current Semester Details
                </h3>
                {isEditing ? (
                  <div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                        <input
                          type="date"
                          name="startDate"
                          value={form.startDate}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                        <input
                          type="date"
                          name="endDate"
                          value={form.endDate}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
                          disabled
                        />
                      </div>
                    </div>
                    <div className="flex justify-end space-x-3">
                      <button
                        onClick={() => setIsEditing(false)}
                        className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition duration-200"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={() => setShowConfirm("updateSemester")}
                        className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition duration-200"
                      >
                        Save Changes
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="mb-4 md:mb-0">
                      <div className="flex items-center mb-2">
                        <span className="text-gray-600 font-medium mr-3">Start Date:</span>
                        <span className="text-gray-800 font-semibold">{semester?.startDate}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="text-gray-600 font-medium mr-3">End Date:</span>
                        <span className="text-gray-800 font-semibold">{semester?.endDate}</span>
                      </div>
                    </div>
                    <div className="flex space-x-3">
                      <button
                        onClick={() => setIsEditing(true)}
                        className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg font-medium transition duration-200 flex items-center"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                        Edit Semester
                      </button>
                      <button
                        onClick={() => setShowConfirm("endSemester")}
                        className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition duration-200 flex items-center"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        End Semester
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Calendar Section */}
          {calendar.length > 0 && (
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center">
                  <span className="bg-purple-100 text-purple-800 p-2 rounded-full mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <h3 className="text-xl font-semibold text-gray-800">
                    Academic Calendar
                  </h3>
                </div>
                <div className="flex items-center">
                  <span className="text-sm text-gray-500 mr-3">
                    {calendar.length} days total
                  </span>
                  <div className="inline-flex rounded-md shadow-sm">
                    <button
                      onClick={() => setViewMode("month")}
                      className={`px-3 py-1 text-sm font-medium rounded-l-lg ${viewMode === "month" ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                    >
                      Month View
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`px-3 py-1 text-sm font-medium rounded-r-lg ${viewMode === "list" ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                    >
                      List View
                    </button>
                  </div>
                </div>
              </div>
              
              {viewMode === "month" ? (
                // Month View
                <div className="space-y-8">
                  {Object.entries(monthGroups).map(([monthYear, days]) => (
                    <div key={monthYear} className="border rounded-lg overflow-hidden">
                      <div className="bg-gray-50 px-4 py-2 border-b">
                        <h4 className="font-semibold text-gray-700">{monthYear}</h4>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Date
                              </th>
                              <th scope="col" className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Description
                              </th>
                              <th scope="col" className="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Holiday
                              </th>
                              <th scope="col" className="px-4 py-2 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Exam
                              </th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {days.map((day, i) => (
                              <tr key={i} className={events[day.date]?.type === "holiday" ? "bg-blue-50" : events[day.date]?.type === "exam" ? "bg-red-50" : ""}>
                                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                                  {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                                </td>
                                <td className="px-4 py-3 whitespace-nowrap">
                                  <input
                                    type="text"
                                    value={events[day.date]?.description || ""}
                                    onChange={(e) => handleEventChange(day.date, "description", e.target.value)}
                                    className="w-full px-3 py-1 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    placeholder="Event description"
                                  />
                                </td>
                                <td className="px-4 py-3 whitespace-nowrap text-center">
                                  <input
                                    type="checkbox"
                                    checked={events[day.date]?.type === "holiday"}
                                    onChange={() => toggleEventType(day.date, "holiday")}
                                    className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                                  />
                                </td>
                                <td className="px-4 py-3 whitespace-nowrap text-center">
                                  <input
                                    type="checkbox"
                                    checked={events[day.date]?.type === "exam"}
                                    onChange={() => toggleEventType(day.date, "exam")}
                                    className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                                  />
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                // List View
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Description
                        </th>
                        <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Holiday
                        </th>
                        <th scope="col" className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Exam
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {calendar.map((day, i) => (
                        <tr key={i} className={events[day.date]?.type === "holiday" ? "bg-blue-50" : events[day.date]?.type === "exam" ? "bg-red-50" : ""}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <input
                              type="text"
                              value={events[day.date]?.description || ""}
                              onChange={(e) => handleEventChange(day.date, "description", e.target.value)}
                              className="w-full px-3 py-1 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                              placeholder="Event description"
                            />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-center">
                            <input
                              type="checkbox"
                              checked={events[day.date]?.type === "holiday"}
                              onChange={() => toggleEventType(day.date, "holiday")}
                              className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                            />
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-center">
                            <input
                              type="checkbox"
                              checked={events[day.date]?.type === "exam"}
                              onChange={() => toggleEventType(day.date, "exam")}
                              className="h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 rounded"
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Dialog */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl overflow-hidden w-full max-w-md">
            <div className="p-6">
              <div className="flex items-center mb-4">
                <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-blue-100">
                  <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    {showConfirm === "startSemester" && "Start Semester Confirmation"}
                    {showConfirm === "updateSemester" && "Update Semester Confirmation"}
                    {showConfirm === "endSemester" && "End Semester Confirmation"}
                  </h3>
                </div>
              </div>
              <div className="mt-2">
                <p className="text-sm text-gray-500">
                  {showConfirm === "startSemester" && "Are you sure you want to start the semester? This will set the current academic term."}
                  {showConfirm === "updateSemester" && "Are you sure you want to save these changes? This will update the current semester details."}
                  {showConfirm === "endSemester" && "Are you sure you want to end the semester? This action cannot be undone and will also check if a full academic year has been completed."}
                </p>
              </div>
            </div>
            <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
              <button
                type="button"
                onClick={() => handleConfirm(showConfirm)}
                className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-blue-600 text-base font-medium text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:ml-3 sm:w-auto sm:text-sm"
              >
                Confirm
              </button>
              <button
                type="button"
                onClick={() => setShowConfirm(null)}
                className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
              >
                Cancel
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

export default AdminAcademicTerm;