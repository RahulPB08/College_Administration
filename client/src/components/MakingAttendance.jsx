import React, { useEffect, useState } from "react";
import axios from "axios";
import { markAttendance } from "../contract/AttendanceContractInteract";
import ChatPopup from "../ChatBot/ChatPopup";

const MakingAttendance = () => {
  const facultyEmail = localStorage.getItem("email");
  const [facultyInfo, setFacultyInfo] = useState(null);
  const [students, setStudents] = useState([]);
  const [subject, setSubject] = useState(null);
  const [timeSlot, setTimeSlot] = useState(null);
  const [markedStudents, setMarkedStudents] = useState(new Set());
  const [loadingStudent, setLoadingStudent] = useState(null);
  const [successMessage, setSuccessMessage] = useState("");

  const getAttendanceKey = (facultyEmail, subject, timeSlot) => {
    return `attendance_${facultyEmail}_${subject}_${timeSlot}`;
  };

  const loadMarkedAttendance = (facultyEmail, subject, timeSlot) => {
    const key = getAttendanceKey(facultyEmail, subject, timeSlot);
    const storedData = localStorage.getItem(key);

    if (storedData) {
      const parsedData = JSON.parse(storedData);
      const currentTime = Date.now();
      if (parsedData.timestamp && currentTime - parsedData.timestamp < 3600000) {
        setMarkedStudents(new Set(parsedData.students));
      } else {
        localStorage.removeItem(key);
      }
    }
  };

  useEffect(() => {
    if (facultyEmail) {
      axios
        .get(`http://localhost:4000/api/faculty/profile/${facultyEmail}`)
        .then((response) => {
          setFacultyInfo(response.data.data);
          return response.data;
        })
        .then((faculty) => {
          console.log(faculty)

          return axios.get(
            `http://localhost:4000/api/getCurrentLecture/CSE/${faculty.data.email}`
          );
        })
        .then((response) => {
          setSubject(response.data.lecture.subject);
          setTimeSlot(response.data.lecture.time);
          setStudents(response.data.students);
          loadMarkedAttendance(facultyEmail, response.data.lecture.subject, response.data.lecture.time);
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
    }
  }, [facultyEmail]);

  const markStudentAttendance = async (studentEmail, isPresent, year) => {
    setLoadingStudent(studentEmail);
    setSuccessMessage("");
    try {
      await markAttendance(studentEmail, subject, isPresent);
      await axios.post("/api/makeStudentAbsentOrPresent", {
        studentEmail,
        subject,
        isPresent,
        facultyEmail,
        year,
      });

      setMarkedStudents((prev) => {
        const updatedSet = new Set(prev);
        updatedSet.add(studentEmail);
        const key = getAttendanceKey(facultyEmail, subject, timeSlot);
        localStorage.setItem(
          key,
          JSON.stringify({ students: Array.from(updatedSet), timestamp: Date.now() })
        );
        return updatedSet;
      });

      setSuccessMessage(`Attendance marked for ${studentEmail}`);
    } catch (error) {
      console.error("Error marking attendance:", error);
    } finally {
      setLoadingStudent(null);
      setTimeout(() => setSuccessMessage(""), 3000); // clear message after 3 seconds
    }
  };

  return (
    <div className="flex flex-col pt-20 items-center p-6 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Mark Attendance</h2>

      {facultyInfo && (
        <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-3xl mb-6 border border-gray-200">
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Faculty: <span className="font-bold">{facultyInfo.name}</span> ({facultyInfo.email})
          </h3>
          <p className="text-gray-600">Subject: <span className="font-medium">{subject}</span></p>
          <p className="text-gray-600">Time Slot: <span className="font-medium">{timeSlot}</span></p>
          <p className="text-gray-600">Department: <span className="font-medium">{facultyInfo.department}</span></p>
        </div>
      )}

      {successMessage && (
        <div className="mb-4 w-full max-w-2xl px-4">
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg shadow text-center transition">
            {successMessage}
          </div>
        </div>
      )}

      <div className="w-full max-w-3xl bg-white shadow-lg rounded-xl p-6 border border-gray-200">
        {students.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {students.map((student) => (
              <li
                key={student.email}
                className="flex justify-between items-center py-4"
              >
                <span className="text-gray-700 font-medium">
                  {student.name} ({student.email})
                </span>
                <div className="flex gap-3">
                  <button
                    onClick={() => markStudentAttendance(student.email, true, student.year)}
                    className={`flex items-center justify-center px-4 py-2 rounded-lg text-white transition duration-200 ${
                      markedStudents.has(student.email)
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-green-500 hover:bg-green-600"
                    }`}
                    disabled={markedStudents.has(student.email) || loadingStudent === student.email}
                  >
                    {loadingStudent === student.email ? (
                      <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z" />
                      </svg>
                    ) : "Present"}
                  </button>
                  <button
                    onClick={() => markStudentAttendance(student.email, false, student.year)}
                    className={`flex items-center justify-center px-4 py-2 rounded-lg text-white transition duration-200 ${
                      markedStudents.has(student.email)
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-red-500 hover:bg-red-600"
                    }`}
                    disabled={markedStudents.has(student.email) || loadingStudent === student.email}
                  >
                    {loadingStudent === student.email ? (
                      <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z" />
                      </svg>
                    ) : "Absent"}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-600 text-center">No students found.</p>
        )}
      </div>
      <ChatPopup />
    </div>
  );
};

export default MakingAttendance;
