import React, { useEffect, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import axios from "axios";
import ChatPopup from "../ChatBot/ChatPopup";

const AcademicCalendar = () => {
  const [calendarData, setCalendarData] = useState([]);
  const [events, setEvents] = useState({});
  const [selectedDate, setSelectedDate] = useState(null); // Store selected date

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/getCurrentSemester")
      .then((res) => {
        const rawData = res.data.semester.calendar || [];

        const eventsMap = rawData.reduce((acc, item) => {
          acc[item.date] = { type: item.type, description: item.description };
          return acc;
        }, {});

        setCalendarData(rawData);
        setEvents(eventsMap);
      })
      .catch((err) => console.error("Error fetching calendar:", err));
  }, []);

  // Highlight holidays and exams
  const tileClassName = ({ date }) => {
    // Manually format date to YYYY-MM-DD to avoid timezone issues
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const day = String(date.getDate()).padStart(2, "0");
    const dateStr = `${year}-${month}-${day}`;

    if (events[dateStr]) {
      if (events[dateStr].type === "holiday") return "bg-red-100 rounded-full";
      if (events[dateStr].type === "exam") return "bg-blue-100 rounded-full";
    }
    return "";
  };

  // Handle date selection
  const handleDateClick = (value) => {
    // Manually format date to YYYY-MM-DD to avoid timezone issues
    const year = value.getFullYear();
    const month = String(value.getMonth() + 1).padStart(2, "0"); // Months are 0-based
    const day = String(value.getDate()).padStart(2, "0");
    const dateStr = `${year}-${month}-${day}`;
    setSelectedDate({ date: dateStr, ...events[dateStr] });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8 transform transition-all duration-300 hover:shadow-2xl">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-6 text-center">
          Academic Calendar
        </h2>

        <div className="relative">
          <Calendar
            tileClassName={tileClassName}
            onClickDay={handleDateClick}
            className="border-none rounded-lg shadow-sm w-full mx-auto bg-white p-4"
          />
        </div>

        {/* Display Selected Date Info */}
        {selectedDate && (
          <div className="mt-6 p-6 bg-gray-100 rounded-xl shadow-inner transition-all duration-200">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              Details for {selectedDate.date}
            </h3>
            <p className="text-gray-700">
              <span className="font-medium">Type: </span>
              {selectedDate.type || "No event"}
            </p>
            <p className="text-gray-700">
              <span className="font-medium">Description: </span>
              {selectedDate.description || "No description available"}
            </p>
          </div>
        )}

        <div className="mt-6 flex flex-wrap gap-4 justify-center">
          <span className="px-4 py-2 bg-red-500 text-white text-sm font-medium rounded-full shadow-sm hover:bg-red-600 transition-colors">
            Holiday
          </span>
          <span className="px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-full shadow-sm hover:bg-blue-600 transition-colors">
            Exam
          </span>
          <span className="px-4 py-2 bg-yellow-500 text-white text-sm font-medium rounded-full shadow-sm hover:bg-yellow-600 transition-colors">
            Current Date
          </span>
        </div>

        <ChatPopup />
      </div>
    </div>
  );
};

export default AcademicCalendar;