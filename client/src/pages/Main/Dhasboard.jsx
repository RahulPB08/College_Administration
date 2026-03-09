import React, { useState, useEffect } from "react";
import {
  User,
  Calendar,
  FileText,
  MessageSquare,
  DollarSign,
  Users,
  Clock,
  BookOpen,
  Bell,
  Building,
  FileCheck,
  ChevronRight,
  StickyNote,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ChatPopup from "../../ChatBot/ChatPopup";

const Dashboard = () => {
  const navigate = useNavigate();

  const [electionData, setElectionData] = useState(null);
  const [bookingData, setBookingData] = useState(null);
  const [leaveData, setLeaveData] = useState(null);
  const [complaintData, setComplaintData] = useState(null);
  const [facultyAvailability, setFacultyAvailability] = useState({
    available: 0,
    unavailable: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch data from APIs
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch booking data
        const bookingResponse = await fetch(
          "http://localhost:4000/api/bookings/data"
        );
        const bookingData = await bookingResponse.json();
        setBookingData(bookingData);

        // Fetch leave application data
        const leaveResponse = await axios.get(
          "http://localhost:4000/api/leave-applications?page=1&limit=10"
        );
        setLeaveData(leaveResponse.data);

        // Fetch complaint data
        const complaintResponse = await fetch(
          "http://localhost:4000/api/complaints/users"
        );
        const complaintData = await complaintResponse.json();
        setComplaintData(complaintData);

        // Fetch faculty availability data
        const facultyResponse = await axios.get(
          "http://localhost:4000/api/faculty-availability"
        );
        setFacultyAvailability(facultyResponse.data);

        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setError("Failed to fetch data. Please try again.");
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-blue-800 font-medium">Loading dashboard data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="text-center p-8 bg-white rounded-xl shadow-lg">
          <div className="text-red-500 text-5xl mb-4">!</div>
          <p className="text-red-600 font-medium mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-md"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 pt-20 gap-6">
        {/* Timetable Card */}
        <DashboardCard
          icon={<Clock className="w-5 h-5 text-white" />}
          iconBg="bg-blue-600"
          title="View Timetable"
          route="/time-schedule"
          navigate={navigate}
          color="blue"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-blue-400"></div>
            <span className="font-medium text-gray-800">Today's Schedule</span>
          </div>
          <div className="text-sm text-gray-600 pl-4">
            Check your daily classes and activities
          </div>
        </DashboardCard>

        {/* Assignment Card */}
        <DashboardCard
          icon={<BookOpen className="w-5 h-5 text-white" />}
          iconBg="bg-indigo-600"
          title="View Assignment"
          route="/dashboard/assignment"
          navigate={navigate}
          color="indigo"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Available:</span>
            <span className="font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">
              {facultyAvailability.available}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Unavailable:</span>
            <span className="font-medium text-gray-800 bg-gray-100 px-2 py-1 rounded-md">
              {facultyAvailability.unavailable}
            </span>
          </div>
        </DashboardCard>

        {/* Election Card */}
        <DashboardCard
          icon={<Calendar className="w-5 h-5 text-white" />}
          iconBg="bg-green-600"
          title="Election"
          route="/dashboard/election"
          navigate={navigate}
          color="green"
        >
          <div className="text-gray-600 mb-2">
            Current status of institute facilities and services
          </div>
          <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-green-500 h-full rounded-full"
              style={{ width: "60%" }}
            ></div>
          </div>
        </DashboardCard>

        {/* Notifications Card */}
        <DashboardCard
          icon={<Bell className="w-5 h-5 text-white" />}
          iconBg="bg-yellow-600"
          title="Notifications"
          route="/dashboard/notice"
          navigate={navigate}
          color="yellow"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Total Budget:</span>
            <span className="font-medium text-gray-800">$20,000</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Expenses:</span>
            <span className="font-medium text-gray-800">$15,000</span>
          </div>
          <div className="w-full bg-gray-200 h-2 rounded-full mt-2 overflow-hidden">
            <div
              className="bg-yellow-500 h-full rounded-full"
              style={{ width: "75%" }}
            ></div>
          </div>
        </DashboardCard>

        {/* Facility Booking Card */}
        <DashboardCard
          icon={<Building className="w-5 h-5 text-white" />}
          iconBg="bg-green-600"
          title="Facility Booking"
          route="/dashboard/booking-details"
          navigate={navigate}
          color="green"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Booked:</span>
            <span className="font-medium text-red-600 bg-red-50 px-2 py-1 rounded-md">
              {bookingData?.booked?.length || 0}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Available:</span>
            <span className="font-medium text-green-600 bg-green-50 px-2 py-1 rounded-md">
              {bookingData?.available?.length || 0}
            </span>
          </div>
        </DashboardCard>

        {/* Applications Card */}
        <DashboardCard
          icon={<FileCheck className="w-5 h-5 text-white" />}
          iconBg="bg-purple-600"
          title="Applications"
          route="/dashboard/leave-details"
          navigate={navigate}
          color="purple"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Pending:</span>
            <span className="font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded-md">
              {leaveData?.pending || 0}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Approved:</span>
            <span className="font-medium text-green-600 bg-green-50 px-2 py-1 rounded-md">
              {leaveData?.approved || 0}
            </span>
          </div>
        </DashboardCard>

        {/* Faculty Availability Card */}
        <DashboardCard
          icon={<Users className="w-5 h-5 text-white" />}
          iconBg="bg-purple-600"
          title="Faculty Availability"
          route="/dashboard/faculty-details"
          navigate={navigate}
          color="purple"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div className="bg-purple-500 h-full rounded-full"
                style={{ width: `${(facultyAvailability.available / (facultyAvailability.available + facultyAvailability.unavailable)) * 100}%` }}>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="text-center p-2 bg-purple-50 rounded-lg">
              <div className="text-sm text-gray-600">Available</div>
              <div className="font-bold text-purple-700">{facultyAvailability.available}</div>
            </div>
            <div className="text-center p-2 bg-gray-100 rounded-lg">
              <div className="text-sm text-gray-600">Unavailable</div>
              <div className="font-bold text-gray-700">{facultyAvailability.unavailable}</div>
            </div>
          </div>
        </DashboardCard>

        {/* Complaint Card */}
        <DashboardCard
          icon={<FileText className="w-5 h-5 text-white" />}
          iconBg="bg-red-600"
          title="Complaints"
          route="/complaint"
          navigate={navigate}
          color="red"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-full bg-red-100 h-2 rounded-full overflow-hidden">
              <div
                className="bg-red-500 h-full rounded-full"
                style={{
                  width: `${(facultyAvailability.available /
                      (facultyAvailability.available +
                        facultyAvailability.unavailable)) *
                    100
                    }%`,
                }}
              ></div>
            </div>
          </div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Pending:</span>
            <span className="font-medium text-red-600 bg-red-50 px-2 py-1 rounded-md">
              {leaveData?.pending || 0}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Resolved:</span>
            <span className="font-medium text-green-600 bg-green-50 px-2 py-1 rounded-md">
              {leaveData?.approved || 0}
            </span>
          </div>
        </DashboardCard>

        {/* Administrative Request for Student Card */}
        <DashboardCard
          icon={<FileCheck className="w-5 h-5 text-white" />}
          iconBg="bg-blue-600"
          title="Admin Requests"
          route="/AdministrativeRequestStudent"
          navigate={navigate}
          color="blue"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-full bg-blue-100 h-2 rounded-full overflow-hidden">
              <div
                className="bg-blue-500 h-full rounded-full"
                style={{
                  width: `${(facultyAvailability.available /
                      (facultyAvailability.available +
                        facultyAvailability.unavailable)) *
                    100
                    }%`,
                }}
              ></div>
            </div>
          </div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Pending:</span>
            <span className="font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
              {leaveData?.pending || 0}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Approved:</span>
            <span className="font-medium text-green-600 bg-green-50 px-2 py-1 rounded-md">
              {leaveData?.approved || 0}
            </span>
          </div>
        </DashboardCard>

        {/* Scholarship Card */}
        <DashboardCard
          icon={<DollarSign className="w-5 h-5 text-white" />}
          iconBg="bg-green-600"
          title="Scholarship"
          route="/student/dashboard/scholarshipApply"
          navigate={navigate}
          color="green"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-full bg-green-100 h-2 rounded-full overflow-hidden">
              <div
                className="bg-green-500 h-full rounded-full"
                style={{
                  width: `${(facultyAvailability.available /
                      (facultyAvailability.available +
                        facultyAvailability.unavailable)) *
                    100
                    }%`,
                }}
              ></div>
            </div>
          </div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Pending:</span>
            <span className="font-medium text-yellow-600 bg-yellow-50 px-2 py-1 rounded-md">
              {leaveData?.pending || 0}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Approved:</span>
            <span className="font-medium text-green-600 bg-green-50 px-2 py-1 rounded-md">
              {leaveData?.approved || 0}
            </span>
          </div>
        </DashboardCard>

        {/* Student Dashboard Remark Card */}
        <DashboardCard
          icon={<StickyNote className="w-5 h-5 text-white" />}
          iconBg="bg-purple-600"
          title="Student Remarks"
          route="/remark"
          navigate={navigate}
          color="purple"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="w-full bg-purple-100 h-2 rounded-full overflow-hidden">
              <div
                className="bg-purple-500 h-full rounded-full"
                style={{
                  width: `${(facultyAvailability.available /
                      (facultyAvailability.available +
                        facultyAvailability.unavailable)) *
                    100
                    }%`,
                }}
              ></div>
            </div>
          </div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Pending:</span>
            <span className="font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded-md">
              {leaveData?.pending || 0}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Approved:</span>
            <span className="font-medium text-green-600 bg-green-50 px-2 py-1 rounded-md">
              {leaveData?.approved || 0}
            </span>
          </div>
        </DashboardCard>
      </div>
      <ChatPopup />
    </div>
  );
};

// Reusable Dashboard Card Component
const DashboardCard = ({
  icon,
  iconBg,
  title,
  children,
  route,
  navigate,
  color,
}) => {
  // Map color names to their gradient classes
  const gradientMap = {
    blue: "from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700",
    indigo:
      "from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700",
    green:
      "from-green-500 to-green-600 hover:from-green-600 hover:to-green-700",
    yellow:
      "from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700",
    purple:
      "from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700",
  };

  const buttonGradient =
    gradientMap[color] ||
    "from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700";

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-100">
      <div className="flex items-center gap-3 mb-5">
        <div className={`${iconBg} p-2 rounded-lg shadow-md`}>{icon}</div>
        <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
      </div>

      <div className="space-y-2 mb-6">{children}</div>

      <button
        onClick={() => navigate(route)}
        className={`w-full py-2.5 px-4 bg-gradient-to-r ${buttonGradient} text-white rounded-lg transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2`}
      >
        <span>View Details</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Dashboard;
