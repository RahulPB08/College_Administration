import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, BookOpen, ChevronRight, ShieldCheck } from 'lucide-react';
import ChatPopup from '../../ChatBot/ChatPopup';

const DashboardCard = ({ icon, iconBg, title, children, route, navigate, color }) => {
  const gradientMap = {
    blue: "from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700",
    indigo: "from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700",
    green: "from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700",
    yellow: "from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700",
    purple: "from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700",
  };

  const buttonGradient = gradientMap[color] || gradientMap.blue;

  return (
    <div 
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border border-gray-100 hover:border-transparent group cursor-pointer"
      onClick={() => navigate(route)}
    >
      <div className="flex items-center gap-4 mb-6">
        <div className={`${iconBg} p-3 rounded-xl shadow-sm group-hover:shadow-md transition-shadow duration-300`}>
          {React.cloneElement(icon, { className: "w-6 h-6 text-white" })}
        </div>
        <h2 className="text-xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors duration-300">
          {title}
        </h2>
      </div>
      
      <div className="space-y-3 mb-7 text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
        {children}
      </div>
      
      <button
        className={`w-full py-3 px-5 bg-gradient-to-r ${buttonGradient} text-white rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-between`}
      >
        <span className="font-medium">Create Account</span>
        <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
      </button>
    </div>
  );
};

const SignUpPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Welcome to <span className="text-blue-600">SGGSIE &T </span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Select your role to begin your educational journey with us
          </p>
        </div>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <DashboardCard
            icon={<GraduationCap />}
            iconBg="bg-blue-500"
            title="Student Portal"
            color="blue"
            route="/signin/student"
            navigate={navigate}
          >
            <p>Access courses, submit assignments.</p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full flex items-center">
                <ShieldCheck className="w-3 h-3 mr-1" /> Secure Login
              </span>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                
              </span>
            </div>
          </DashboardCard>

          <DashboardCard
            icon={<BookOpen />}
            iconBg="bg-indigo-500"
            title="Faculty Portal"
            color="indigo"
            route="/signin/faculty"
            navigate={navigate}
          >
            <p>Manage courses, engage with students.</p>
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full flex items-center">
                <ShieldCheck className="w-3 h-3 mr-1" /> Secure Access
              </span>
              <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full">
                Analytics Dashboard
              </span>
            </div>
          </DashboardCard>
        </div>
      </div>
      <ChatPopup />
    </div>
  );
};

export default SignUpPage;