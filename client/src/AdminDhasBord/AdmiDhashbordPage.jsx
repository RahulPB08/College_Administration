import React from "react";
import {
  File,
  Bot,
  ClipboardCheck,
  MessageCircleWarning,
  User,
  Calendar,
  FileText,
  MessageSquare,
  DollarSign,
  Users,
  Bell,
  FileWarning,
  Clock,
  Book,
  Building,
  FileCheck,
  ChevronRight,
  Clipboard,
  CalendarDays,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const AdminDashboardPage = () => {
  const navigate = useNavigate();

  return (
    <div className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 pt-20 gap-6">
        {/* Update TimeTable Card */}
        <DashboardCard
          icon={<Clock className="w-5 h-5 text-white" />}
          iconBg="bg-blue-600"
          title="Update TimeTable"
          route="/admin/dashboard/timetable"
          navigate={navigate}
          color="blue"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-blue-400"></div>
            <span className="font-medium text-gray-800">
              Schedule Management
            </span>
          </div>
          <div className="text-sm text-gray-600 pl-4">
            Create and modify class schedules and activities
          </div>
        </DashboardCard>

        {/* Academic Calendar Card */}
        <DashboardCard
          icon={<CalendarDays className="w-5 h-5 text-white" />}
          iconBg="bg-indigo-600"
          title="Academic Calendar"
          route="/admin/dashboard/term"
          navigate={navigate}
          color="indigo"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-indigo-400"></div>
            <span className="font-medium text-gray-800">Term Planning</span>
          </div>
          <div className="text-sm text-gray-600 pl-4">
            Manage important dates and academic events
          </div>
        </DashboardCard>

        {/* Facility Booking Card */}
        <DashboardCard
          icon={<Building className="w-5 h-5 text-white" />}
          iconBg="bg-green-600"
          title="Facility Booking"
          route="/admin/dashboard/booking"
          navigate={navigate}
          color="green"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-green-400"></div>
            <span className="font-medium text-gray-800">
              Resource Management
            </span>
          </div>
          <div className="text-sm text-gray-600 pl-4">
            Monitor and approve facility reservation requests
          </div>
          <div className="w-full bg-gray-200 h-2 rounded-full mt-2 overflow-hidden">
            <div
              className="bg-green-500 h-full rounded-full"
              style={{ width: "70%" }}
            ></div>
          </div>
        </DashboardCard>

        {/* Applications Card */}
        <DashboardCard
          icon={<FileCheck className="w-5 h-5 text-white" />}
          iconBg="bg-purple-600"
          title="Applications"
          route="/admin/dashboard/leaves"
          navigate={navigate}
          color="purple"
        >
          <div className="grid grid-cols-2 gap-2">
            <div className="text-center p-2 bg-purple-50 rounded-lg">
              <div className="font-bold text-purple-700">
                Application Management
              </div>
            </div>
            <div className="text-center p-2 bg-gray-100 rounded-lg"></div>
          </div>
        </DashboardCard>

        {/* Election Card */}
        <DashboardCard
          icon={<Clipboard className="w-5 h-5 text-white" />}
          iconBg="bg-green-600"
          title="Election"
          route="/admin/dashboard/election"
          navigate={navigate}
          color="green"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-gray-600">Candidates:</span>
          </div>
          <div className="flex items-center justify-between"></div>
          <div className="w-full bg-gray-200 h-2 rounded-full mt-2 overflow-hidden">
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
          title="Add Notification"
          route="/admin/dashboard/notices"
          navigate={navigate}
          color="yellow"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
            <span className="font-medium text-gray-800">Announcements</span>
          </div>
          <div className="text-sm text-gray-600 pl-4">
            Create and publish important notices for students and faculty
          </div>
        </DashboardCard>

        {/* Complaints Card */}
        <DashboardCard
          icon={<FileWarning className="w-5 h-5 text-white" />}
          iconBg="bg-yellow-600"
          title="Complaints"
          route="/complaint"
          navigate={navigate}
          color="yellow"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
            <span className="font-semibold text-yellow-800">Complaint Desk</span>
          </div>
          <p className="text-sm text-yellow-700 pl-4">
            Track and resolve student/faculty complaints with priority-based handling.
          </p>
        </DashboardCard>

        {/* Scholarship Card */}
        <DashboardCard
          icon={<DollarSign className="w-5 h-5 text-white" />}
          iconBg="bg-purple-600"
          title="Scholarship"
          route="/admin/dashboard/scholarshipAdmin"
          navigate={navigate}
          color="purple"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-purple-400"></div>
            <span className="font-semibold text-purple-800">Funding Access</span>
          </div>
          <p className="text-sm text-purple-700 pl-4">
            Approve and monitor student scholarships and financial aid processes.
          </p>
        </DashboardCard>

        {/* Chatbot Data Management */}
        <DashboardCard
          icon={<Bot className="w-5 h-5 text-white" />}
          iconBg="bg-green-600"
          title="ChatBot Data"
          route="/admin/dashboard/chatbot"
          navigate={navigate}
          color="green"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-green-400"></div>
            <span className="font-semibold text-green-800">ChatBot Insights</span>
          </div>
          <p className="text-sm text-green-700 pl-4">
            Monitor queries, update bot knowledge base, and train with new data.
          </p>
        </DashboardCard>

        {/* Administrative Requests by Admin */}
        <DashboardCard
          icon={<ClipboardCheck className="w-5 h-5 text-white" />}
          iconBg="bg-blue-600"
          title="Admin Requests"
          route="/AdministrativeRequestByAdminFrontend"
          navigate={navigate}
          color="blue"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-blue-400"></div>
            <span className="font-semibold text-blue-800">Request Panel</span>
          </div>
          <p className="text-sm text-blue-700 pl-4">
            Initiate or respond to admin-level academic and administrative requests.
          </p>
        </DashboardCard>

        {/* Admin Dashboard Remark */}
        <DashboardCard
          icon={<MessageCircleWarning className="w-5 h-5 text-white" />}
          iconBg="bg-red-600"
          title="Admin Remarks"
          route="/admin/dashboard/remark"
          navigate={navigate}
          color="red"
        >
          <div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-red-400"></div>
            <span className="font-semibold text-red-800">Remark History</span>
          </div>
          <p className="text-sm text-red-700 pl-4">
            Add feedback or remarks related to student, faculty, or system activities.
          </p>
        </DashboardCard>

      </div>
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
    red: "from-red-500 to-red-600 hover:from-red-600 hover:to-red-700",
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

export default AdminDashboardPage;
