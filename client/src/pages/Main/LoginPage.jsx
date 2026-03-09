import React from "react";
import { useNavigate } from "react-router-dom";
import { GraduationCap, BookOpen, ShieldCheck, ChevronRight } from "lucide-react";
import SplitText from "../SplitText/SplitText";
import ChatPopup from "../../ChatBot/ChatPopup";

const DashboardCard = ({ icon, iconBg, title, children, route, navigate, color }) => {
  const gradientMap = {
    blue: "from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700",
    indigo: "from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700",
    purple: "from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700",
  };

  const buttonGradient = gradientMap[color] || gradientMap.blue;

  return (
    <div 
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border border-gray-100 hover:border-transparent group cursor-pointer h-full flex flex-col"
      onClick={() => navigate(route)}
    >
      <div className="flex flex-col items-center text-center mb-6">
        <div className={`${iconBg} p-4 rounded-full shadow-sm group-hover:shadow-md transition-all duration-300 mb-4`}>
          {React.cloneElement(icon, { className: "w-8 h-8 text-white" })}
        </div>
        <h2 className="text-2xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors duration-300">
          {title}
        </h2>
      </div>
      
      <div className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300 mb-7 flex-grow">
        {children}
      </div>
      
      <button
        className={`w-full py-3 px-5 bg-gradient-to-r ${buttonGradient} text-white rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2`}
      >
        <span className="font-medium">Login Now</span>
        <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
      </button>
    </div>
  );
};

const LoginPortal = () => {
  const navigate = useNavigate();

  const handleAnimationComplete = () => {
    console.log("All letters have animated!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-6xl mx-auto">
        {/* Animated Header */}
        <div className="mb-12 text-center">
          <SplitText
            text="Welcome to Login Portal"
            className="text-4xl md:text-5xl font-extrabold text-center bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent mb-4"
            delay={70}
            animationFrom={{ opacity: 0, transform: "translate3d(-50px,0,0)" }}
            animationTo={{ opacity: 1, transform: "translate3d(0,0,0)" }}
            easing="easeOutCubic"
            threshold={0.3}
            rootMargin="-50px"
            onLetterAnimationComplete={handleAnimationComplete}
          />
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Select your portal to access your personalized dashboard and resources
          </p>
        </div>

        {/* Portal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <DashboardCard
            icon={<GraduationCap />}
            iconBg="bg-blue-500"
            title="Student Portal"
            color="blue"
            route="/login/student"
            navigate={navigate}
          >
            <p className="mb-3">Access courses, submit assignments, and track your academic progress.</p>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full flex items-center">
                <ShieldCheck className="w-3 h-3 mr-1" /> Secure Access
              </span>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                Progress Tracking
              </span>
            </div>
          </DashboardCard>

          <DashboardCard
            icon={<BookOpen />}
            iconBg="bg-indigo-500"
            title="Faculty Portal"
            color="indigo"
            route="/login/faculty"
            navigate={navigate}
          >
            <p className="mb-3">Manage courses, engage with students, and access teaching resources.</p>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full flex items-center">
                <ShieldCheck className="w-3 h-3 mr-1" /> Secure Portal
              </span>
              <span className="text-xs bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full">
                Analytics Dashboard
              </span>
            </div>
          </DashboardCard>

          <DashboardCard
            icon={<ShieldCheck />}
            iconBg="bg-purple-500"
            title="Admin Portal"
            color="purple"
            route="/login/admin"
            navigate={navigate}
          >
            <p className="mb-3">Manage user accounts, configure settings, and monitor system performance.</p>
            <div className="flex flex-wrap justify-center gap-2">
              <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full flex items-center">
                <ShieldCheck className="w-3 h-3 mr-1" /> Admin Controls
              </span>
              <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
                System Analytics
              </span>
            </div>
          </DashboardCard>
        </div>
      </div>
      <ChatPopup />
    </div>
  );
};

export default LoginPortal;