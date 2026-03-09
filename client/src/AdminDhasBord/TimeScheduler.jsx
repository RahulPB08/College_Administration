import React, { useState, useEffect } from "react";
import axios from "axios";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment-timezone";
import "react-big-calendar/lib/css/react-big-calendar.css";
import ChatPopup from "../ChatBot/ChatPopup";

const localizer = momentLocalizer(moment);

const TimeScheduler = () => {
  const email = localStorage.getItem("email");
  const [scheduleData, setScheduleData] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isLoading, setIsLoading] = useState(true);

  const dayMapping = {
    sunday: 0,
    monday: 1,
    tuesday: 2,
    wednesday: 3,
    thursday: 4,
    friday: 5,
    saturday: 6,
  };

  const fetchSchedule = async (selectedDate) => {
    setIsLoading(true);
    try {
      const response = await axios.get(`http://localhost:4000/api/schedule/${email}`);
      
      let transformedData = [];

      Object.entries(response.data).forEach(([day, events]) => {
        if (!dayMapping.hasOwnProperty(day.toLowerCase())) return;
        const targetDay = dayMapping[day.toLowerCase()];

        events.forEach((event, index) => {
          if (!event.time) return;

          const match = event.time.match(/(\d+):(\d+)\s?(AM|PM)?/i);
          if (!match) return;

          let [_, hour, minute, period] = match;
          hour = parseInt(hour, 10);
          minute = parseInt(minute, 10);

          if (period) {
            if (period.toUpperCase() === "PM" && hour !== 12) hour += 12;
            if (period.toUpperCase() === "AM" && hour === 12) hour = 0;
          }

          const startDate = moment(selectedDate).startOf("week").add(targetDay, "days").toDate();
          startDate.setHours(hour, minute, 0, 0);

          const endDate = new Date(startDate);
          endDate.setHours(hour + 1, minute, 0, 0);

          transformedData.push({
            id: `${day}-${index}`,
            title: event.subject || "No Title",
            start: startDate,
            end: endDate,
          });
        });
      });

      transformedData.sort((a, b) => a.start - b.start);
      setScheduleData(transformedData);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching schedule data:", error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSchedule(currentDate);
  }, [currentDate]);

  const handleNavigate = (newDate) => {
    setCurrentDate(newDate);
  };

  // Event styling for a professional look
  const eventStyleGetter = (event) => {
    const subjectColors = {
      math: "#4338ca", // Indigo
      english: "#0891b2", // Cyan
      science: "#059669", // Emerald
      history: "#b45309", // Amber
      computer: "#6d28d9", // Purple
      art: "#db2777", // Pink
      music: "#0369a1", // Sky
      language: "#9333ea", // Violet
      physical: "#ea580c", // Orange
    };
    
    // Determine color based on subject
    let backgroundColor = "#2563eb"; // Default blue
    const title = event.title.toLowerCase();
    
    for (const [subject, color] of Object.entries(subjectColors)) {
      if (title.includes(subject)) {
        backgroundColor = color;
        break;
      }
    }

    return {
      style: {
        backgroundColor,
        borderRadius: "6px",
        opacity: 0.95,
        color: "white",
        border: "0",
        display: "block",
        padding: "4px 8px",
        fontSize: "0.875rem",
        fontWeight: "500"
      }
    };
  };

  // Custom toolbar for professional navigation
  const CustomToolbar = (toolbar) => {
    const label = () => {
      const date = moment(toolbar.date);
      return (
        <span className="text-2xl font-bold text-gray-900">{date.format('MMMM YYYY')}</span>
      );
    };

    return (
      <div className="flex items-center justify-between py-4 px-6 bg-white border-b border-gray-200 rounded-t-xl shadow-sm">
        <div className="flex items-center space-x-4">
          <button
            type="button"
            onClick={() => toolbar.onNavigate('PREV')}
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-50 border border-gray-200 rounded-lg shadow-sm hover:bg-gray-100 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => toolbar.onNavigate('TODAY')}
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-blue-600 border border-transparent rounded-lg shadow-sm hover:bg-blue-700 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Today
          </button>
          <button
            type="button"
            onClick={() => toolbar.onNavigate('NEXT')}
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-gray-700 bg-gray-50 border border-gray-200 rounded-lg shadow-sm hover:bg-gray-100 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Next
          </button>
        </div>
        <div className="text-gray-900">{label()}</div>
        <div className="flex items-center space-x-4">
          {toolbar.views.map(name => (
            <button
              key={name}
              type="button"
              className={`inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-lg shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                toolbar.view === name
                  ? 'text-blue-700 bg-blue-50 border border-blue-300'
                  : 'text-gray-700 bg-gray-50 border border-gray-200 hover:bg-gray-100 hover:scale-105'
              }`}
              onClick={() => toolbar.onView(name)}
            >
              {name.charAt(0).toUpperCase() + name.slice(1)}
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 mt-14 to-gray-100 flex items-start justify-center py-12">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="flex items-center justify-between">
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">Class Schedule</h1>
            <button
              onClick={() => fetchSchedule(currentDate)}
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-semibold rounded-lg shadow-md text-white bg-blue-600 hover:bg-blue-700 hover:scale-105 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Refresh
            </button>
          </div>
          <p className="mt-3 text-lg text-gray-600">
            View and manage your weekly class schedule
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,0,0,0.1)]">
          {isLoading ? (
            <div className="flex items-center justify-center h-96 bg-gray-50">
              <div className="inline-flex items-center px-8 py-4 bg-white rounded-xl shadow-lg text-lg font-semibold text-gray-800 animate-pulse">
                <svg className="animate-spin -ml-1 mr-4 h-8 w-8 text-blue-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Loading schedule...
              </div>
            </div>
          ) : (
            <Calendar
              localizer={localizer}
              events={scheduleData}
              startAccessor="start"
              endAccessor="end"
              style={{ height: 700 }}
              defaultView="week"
              views={["week", "day", "agenda"]}
              date={currentDate}
              onNavigate={handleNavigate}
              eventPropGetter={eventStyleGetter}
              components={{
                toolbar: CustomToolbar
              }}
              formats={{
                timeGutterFormat: 'h:mm A',
                eventTimeRangeFormat: ({ start, end }) => {
                  return `${moment(start).format('h:mm A')} - ${moment(end).format('h:mm A')}`;
                },
                dayFormat: 'ddd D'
              }}
            />
          )}
        </div>
      </div>
      
      <div className="fixed bottom-10 right-10">
        <ChatPopup />
      </div>
      
      {/* Global styles for the calendar */}
      <style jsx global>{`
        .rbc-header {
          background: #ffffff;
          padding: 1.25rem;
          font-size: 1rem;
          font-weight: 600;
          color: #111827;
          border-bottom: 1px solid #e5e7eb;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        
        .rbc-time-header-content {
          border-color: #e5e7eb;
        }
        
        .rbc-time-content {
          border-color: #e5e7eb;
          background: #f9fafb;
        }
        
        .rbc-today {
          background: #dbeafe;
        }
        
        .rbc-event {
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          margin: 2px 4px;
          border-radius: 6px;
        }
        
        .rbc-event:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
        }
        
        .rbc-event-label {
          font-size: 0.875rem;
          font-weight: 600;
          padding-left: 4px;
        }
        
        .rbc-timeslot-group {
          border-color: #e5e7eb;
          min-height: 60px;
        }
        
        .rbc-time-view {
          border-color: #e5e7eb;
        }
        
        .rbc-time-gutter .rbc-timeslot-group {
          color: #4b5563;
          font-size: 0.875rem;
          font-weight: 500;
        }
        
        .rbc-day-slot .rbc-time-slot {
          border-color: #f3f4f6;
        }
        
        .rbc-current-time-indicator {
          background: #3b82f6;
          height: 3px;
          border-radius: 2px;
        }
      `}</style>
    </div>
  );
};

export default TimeScheduler;