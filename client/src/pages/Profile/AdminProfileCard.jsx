import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminProfileCard = () => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeSection, setActiveSection] = useState("degrees");

  const token = localStorage.getItem('token');
  const email = localStorage.getItem('email');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(`http://localhost:4000/api/admin/profile`, {
          headers: {
            'Authorization': `Bearer ${token}`
          },
          params: { email }
        });

        if (response.data.success && response.data.user) {
          setUserData(response.data.user);
        } else {
          setError("No data found");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token, email]);

  if (loading) return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-xl">
        <div className="w-16 h-16 border-4 border-t-transparent border-gray-300 rounded-full mx-auto animate-spin"></div>
        <p className="text-center mt-4 text-gray-600 font-medium">Loading profile...</p>
      </div>
    </div>
  );
  
  if (error) return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-xl text-center">
        <div className="w-16 h-16 mx-auto text-red-500">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <p className="text-red-600 font-medium mt-4">Error: {error}</p>
      </div>
    </div>
  );
  
  if (!userData) return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow-xl text-center">
        <p className="text-gray-600">No user data available</p>
      </div>
    </div>
  );

  const { name, email: userEmail, role } = userData;
  const hasAvatar = false;

  const sections = {
    degrees: {
      icon: "🎓",
      title: "Academic Qualifications",
      content: (
        <ul className="space-y-2 mt-3">
          <li className="bg-white p-3 rounded-lg shadow-md">
            <h4 className="font-bold text-gray-800">Ph.D. in Artificial Intelligence</h4>
            <p className="text-gray-700 text-sm">Advanced research in machine learning algorithms</p>
          </li>
          <li className="bg-white p-3 rounded-lg shadow-md">
            <h4 className="font-bold text-gray-800">M.Tech in Computer Science</h4>
            <p className="text-gray-700 text-sm">Indian Institute of Technology, Bombay</p>
          </li>
          <li className="bg-white p-3 rounded-lg shadow-md">
            <h4 className="font-bold text-gray-800">B.Tech in Electrical Engineering</h4>
            <p className="text-gray-700 text-sm">Indian Institute of Technology, Bombay</p>
          </li>
        </ul>
      )
    },
    skills: {
      icon: "🛠️",
      title: "Technical Expertise",
      content: (
        <div className="mt-3 flex flex-wrap gap-2">
          {["Blockchain & Smart Contracts", "Machine Learning", "Cloud Infrastructure", "System Architecture", "Data Analysis", "Deep Learning", "API Development"].map((skill, index) => (
            <span key={index} className="px-3 py-1 bg-white text-gray-800 rounded-full text-sm font-medium shadow-md hover:shadow-lg transition-shadow duration-300">
              {skill}
            </span>
          ))}
        </div>
      )
    },
    institute: {
      icon: "🏫",
      title: "SGGS Institute",
      content: (
        <div className="mt-3 space-y-3">
          <p className="text-gray-700">
            Shri Guru Gobind Singhji Institute of Engineering and Technology (SGGS Nanded) 
            is a prestigious government engineering college in Maharashtra.
          </p>
          
          <div className="bg-white p-4 rounded-lg shadow-md">
            <h4 className="font-bold text-gray-800 mb-2">Popular Branches</h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                "Computer Science & Engineering", 
                "Electronics & Telecommunication", 
                "Mechanical Engineering", 
                "Electrical Engineering",
                "Instrumentation Engineering",
                "Information Technology"
              ].map((branch, index) => (
                <div key={index} className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-gray-500"></div>
                  <span className="text-gray-700 text-sm">{branch}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )
    },
    achievements: {
      icon: "🏆",
      title: "Achievements",
      content: (
        <ul className="space-y-2 mt-3">
          <li className="bg-white p-3 rounded-lg shadow-md flex items-start">
            <span className="text-gray-400 text-xl mr-2">★</span>
            <span className="text-gray-700">Published 5 research papers in top-tier journals</span>
          </li>
          <li className="bg-white p-3 rounded-lg shadow-md flex items-start">
            <span className="text-gray-400 text-xl mr-2">★</span>
            <span className="text-gray-700">Principal investigator for ₹50 lakh funded project</span>
          </li>
          <li className="bg-white p-3 rounded-lg shadow-md flex items-start">
            <span className="text-gray-400 text-xl mr-2">★</span>
            <span className="text-gray-700">Innovation award for blockchain implementation</span>
          </li>
        </ul>
      )
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="bg-white shadow-2xl rounded-2xl overflow-hidden w-full max-w-md animate-fade-in-up">
        {/* Header with white background */}
        <div className="bg-white p-8 relative shadow-md">
          {/* Decorative circles */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gray-100 opacity-50 rounded-full -mr-16 -mt-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gray-100 opacity-50 rounded-full -ml-12 -mb-12"></div>
          
          {/* Avatar */}
          <div className="relative z-10">
            <div className="w-28 h-28 rounded-full border-4 border-gray-100 mx-auto mb-4 overflow-hidden shadow-lg animate-avatar-pulse">
              {hasAvatar ? (
                <img src={avatar} alt={name} className="w-full h-full object-cover" />
              ) : (
                <div className="bg-white w-full h-full flex items-center justify-center text-3xl font-bold text-gray-700">
                  {name?.charAt(0) || "A"}
                </div>
              )}
            </div>

            {/* Name & Role */}
            <h2 className="text-2xl font-bold text-gray-800 text-center">{name}</h2>
            <p className="text-center text-sm text-gray-600 font-medium mt-1 uppercase tracking-wider">{role}</p>
            <div className="flex items-center justify-center mt-2 text-gray-600">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-sm">{userEmail}</span>
            </div>
          </div>
        </div>

        {/* Section Navigation */}
        <div className="flex px-4 pt-4 overflow-x-auto pb-2 scrollbar-hidden">
          {Object.keys(sections).map((key) => (
            <button 
              key={key}
              onClick={() => setActiveSection(key)}
              className={`flex items-center px-3 py-2 mr-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                activeSection === key 
                  ? "bg-white text-gray-800 shadow-lg" 
                  : "bg-gray-50 text-gray-600 hover:bg-gray-100 shadow"
              }`}
            >
              <span className="mr-1">{sections[key].icon}</span>
              <span>{sections[key].title}</span>
            </button>
          ))}
        </div>

        {/* Active Section Content */}
        <div className="p-6">
          <h3 className="text-lg font-bold text-gray-800 flex items-center">
            <span className="mr-2">{sections[activeSection].icon}</span>
            <span>{sections[activeSection].title}</span>
          </h3>
          
          {sections[activeSection].content}
        </div>

        {/* Button - Uncomment if needed */}
        {/* <div className="px-6 pb-6">
          <button className="w-full flex items-center justify-center gap-2 bg-white text-gray-800 font-semibold px-4 py-3 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-200">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
              />
            </svg>
            Edit Profile
          </button>
        </div> */}
      </div>

      {/* Animation CSS */}
      <style>
        {`
          @keyframes fade-in-up {
            0% {
              opacity: 0;
              transform: translateY(20px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fade-in-up {
            animation: fade-in-up 0.6s ease-out forwards;
          }
          
          @keyframes avatar-pulse {
            0% {
              box-shadow: 0 0 0 0 rgba(243, 244, 246, 0.7);
            }
            70% {
              box-shadow: 0 0 0 10px rgba(243, 244, 246, 0);
            }
            100% {
              box-shadow: 0 0 0 0 rgba(243, 244, 246, 0);
            }
          }
          .animate-avatar-pulse {
            animation: avatar-pulse 2s infinite;
          }
          
          .scrollbar-hidden::-webkit-scrollbar {
            display: none;
          }
          .scrollbar-hidden {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}
      </style>
    </div>
  );
};

export default AdminProfileCard;