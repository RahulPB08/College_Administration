import React, { useEffect, useState } from "react";
import { getAttendance, getStudentSubjects } from "../contract/AttendanceContractInteract";
import { uint256ToString } from "../contract/ContractInteract";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  ArcElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import ChatPopup from "../ChatBot/ChatPopup";

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, ArcElement, BarElement, Title, Tooltip, Legend);

const AttendanceVisualise = () => {
  const [attendanceData, setAttendanceData] = useState([]);
  const email = localStorage.getItem("email");

  const fetchDataFromBlockChain = async () => {
    const subjects = await getStudentSubjects(email);
    const attendancePromises = subjects.map(async (subject) => {
      const { totalDays, presentDays } = await getAttendance(email, subject);
      return { subject, totalDays, presentDays };
    });

    const attendanceResults = await Promise.all(attendancePromises);
    setAttendanceData(attendanceResults);
  };

  useEffect(() => {
    fetchDataFromBlockChain();
  }, []);

  if (attendanceData.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-gray-100">
        <div className="bg-white rounded-xl shadow-lg p-6 text-lg font-semibold text-gray-700 animate-pulse">
          Loading attendance data...
        </div>
      </div>
    );
  }

  // Convert subject uint256 values to string
  const subjects2 = attendanceData.map((item) => uint256ToString(item.subject));
  const presentDays = attendanceData.map((item) => Number(item.presentDays));
  const totalDaysArr = attendanceData.map((item) => Number(item.totalDays));

  const totalPresentDays = presentDays.reduce((sum, val) => sum + val, 0);
  const totalDays = totalDaysArr.reduce((sum, val) => sum + val, 0);
  const totalAttendancePercentage = (totalPresentDays / totalDays) * 100;

  const subjectContribution = attendanceData.map((item) => ({
    subject: uint256ToString(item.subject),
    contribution: (Number(item.presentDays) / totalPresentDays) * 100,
  }));

  const overallChartData = {
    labels: [`Attendance: ${totalAttendancePercentage.toFixed(2)}%`],
    datasets: [
      {
        label: "Attendance Percentage",
        data: [totalAttendancePercentage.toFixed(2)],
        backgroundColor:
          totalAttendancePercentage < 75 ? "rgba(239, 68, 68, 0.6)" : "rgba(59, 130, 246, 0.6)",
        borderColor:
          totalAttendancePercentage < 75 ? "rgba(239, 68, 68, 1)" : "rgba(59, 130, 246, 1)",
        borderWidth: 2,
        borderRadius: 8,
      },
    ],
  };

  const doughnutChartData = {
    labels: subjectContribution.map((item) => item.subject),
    datasets: [
      {
        label: "Subject Contribution",
        data: subjectContribution.map((item) => item.contribution),
        backgroundColor: ["#ef4444", "#3b82f6", "#facc15", "#2dd4bf", "#8b5cf6", "#fb923c"],
        borderColor: ["#b91c1c", "#1d4ed8", "#ca8a04", "#0d9488", "#6d28d9", "#ea580c"],
        borderWidth: 2,
        hoverOffset: 12,
      },
    ],
  };

  const subjectWiseStackedChartData = {
    labels: subjects2,
    datasets: [
      {
        label: "Total Days",
        data: totalDaysArr,
        backgroundColor: "rgba(209, 213, 219, 0.5)",
        borderColor: "rgba(209, 213, 219, 1)",
        borderWidth: 2,
        borderRadius: 6,
      },
      {
        label: "Present Days",
        data: presentDays,
        backgroundColor: "rgba(59, 130, 246, 0.6)",
        borderColor: "rgba(59, 130, 246, 1)",
        borderWidth: 2,
        borderRadius: 6,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex items-center justify-center py-12 pt-20">
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight text-center mb-10">
          Attendance Visualization
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-xl shadow-lg p-6 transform transition-all duration-300 hover:shadow-xl">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Total Attendance Percentage
            </h3>
            <div className="relative h-64">
              <Bar
                data={overallChartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: {
                      beginAtZero: true,
                      max: 100,
                      grid: { color: "#e5e7eb" },
                      ticks: { color: "#4b5563", font: { size: 12 } },
                    },
                    x: {
                      grid: { display: false },
                      ticks: { color: "#4b5563", font: { size: 12 } },
                    },
                  },
                  plugins: {
                    legend: { display: false },
                    tooltip: {
                      backgroundColor: "#1f2937",
                      titleFont: { size: 14 },
                      bodyFont: { size: 12 },
                      callbacks: {
                        label: (context) => `${context.raw}%`,
                      },
                    },
                    datalabels: {
                      display: true,
                      color: "#1f2937",
                      font: { size: 14, weight: "bold" },
                      formatter: (value) => `${value}%`,
                      anchor: "end",
                      align: "top",
                    },
                  },
                }}
              />
            </div>
            {totalAttendancePercentage < 75 ? (
              <div className="mt-4 flex items-center p-4 bg-red-100 border-l-4 border-red-500 rounded-lg">
                <svg
                  className="w-6 h-6 text-red-500 mr-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <p className="text-sm font-medium text-red-700">
                  Your attendance is less than 75%! Please improve to meet requirements.
                </p>
              </div>
            ) : (
              <p className="mt-4 text-sm text-gray-600 text-center">
                Great job! Attendance meets requirements
              </p>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 transform transition-all duration-300 hover:shadow-xl">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Subject Contribution to Attendance
            </h3>
            <div className="relative h-64">
              <Doughnut
                data={doughnutChartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      position: "bottom",
                      labels: {
                        color: "#4b5563",
                        font: { size: 12 },
                        padding: 15,
                      },
                    },
                    tooltip: {
                      backgroundColor: "#1f2937",
                      titleFont: { size: 14 },
                      bodyFont: { size: 12 },
                      callbacks: {
                        label: (context) => `${context.raw.toFixed(1)}%`,
                      },
                    },
                  },
                }}
              />
            </div>
          </div>

          <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6 transform transition-all duration-300 hover:shadow-xl">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              Subject-wise Attendance
            </h3>
            <div className="relative h-80">
              <Bar
                data={subjectWiseStackedChartData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    y: {
                      beginAtZero: true,
                      grid: { color: "#e5e7eb" },
                      ticks: { color: "#4b5563", font: { size: 12 } },
                    },
                    x: {
                      grid: { display: false },
                      ticks: { color: "#4b5563", font: { size: 12 } },
                    },
                  },
                  plugins: {
                    legend: {
                      position: "top",
                      labels: { color: "#4b5563", font: { size: 12 } },
                    },
                    tooltip: {
                      backgroundColor: "#1f2937",
                      titleFont: { size: 14 },
                      bodyFont: { size: 12 },
                      callbacks: {
                        label: (context) => `${context.dataset.label}: ${context.raw} days`,
                      },
                    },
                  },
                }}
              />
            </div>
          </div>
        </div>

        <div className="fixed bottom-10 right-10">
          <ChatPopup />
        </div>

        <style>{`
          .chartjs-datalabels {
            color: #1f2937;
            font-weight: bold;
          }
        `}</style>
      </div>
    </div>
  );
};

export default AttendanceVisualise;