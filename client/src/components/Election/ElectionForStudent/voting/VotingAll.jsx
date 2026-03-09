import React from "react";
import { useState, useEffect } from "react";
import { getLiveElections, uint256ToString, convertToDateTimeFromTimestamp } from "../../../../contract/ContractInteract";
import { NavLink } from "react-router-dom";
import { FaVoteYea, FaCalendarAlt, FaHourglassStart, FaHourglassEnd } from "react-icons/fa";
import { ImSpinner8 } from "react-icons/im";

const VotingAll = () => {
  const [allVoteElection, setAllVoteElection] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const tx = await getLiveElections();
        const voting_started_election = await Promise.resolve(tx);
        setAllVoteElection(voting_started_election);
      } catch (err) {
        console.error("Failed to fetch elections:", err);
        setError("Failed to load elections. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <ImSpinner8 className="animate-spin text-4xl text-blue-600 mx-auto mb-4" />
          <p className="text-lg text-gray-600">Loading available elections...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white p-6 rounded-lg shadow-md max-w-md text-center">
          <h2 className="text-xl font-bold text-red-600 mb-4">Error Loading Elections</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {allVoteElection.length === 0 ? (
          <div className="bg-white rounded-xl shadow-md overflow-hidden p-8 text-center">
            <div className="text-gray-400 mb-4">
              <FaVoteYea className="inline-block text-5xl" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No active elections at the moment
            </h3>
            <p className="text-gray-500">
              Check back later for upcoming elections where you can participate.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {allVoteElection.map((election, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="flex-shrink-0 bg-blue-100 p-3 rounded-lg">
                      <FaVoteYea className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-bold text-gray-900">
                        {uint256ToString(election[0])}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start">
                      <FaCalendarAlt className="flex-shrink-0 h-5 w-5 text-gray-400 mt-0.5" />
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-500">Election Date</p>
                        <p className="text-sm text-gray-900">
                          {convertToDateTimeFromTimestamp(election.electionDate.toString())}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <FaHourglassStart className="flex-shrink-0 h-5 w-5 text-gray-400 mt-0.5" />
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-500">Registration Opens</p>
                        <p className="text-sm text-gray-900">
                          {convertToDateTimeFromTimestamp(election.registrationStartTime.toString())}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <FaHourglassEnd className="flex-shrink-0 h-5 w-5 text-gray-400 mt-0.5" />
                      <div className="ml-3">
                        <p className="text-sm font-medium text-gray-500">Registration Closes</p>
                        <p className="text-sm text-gray-900">
                          {convertToDateTimeFromTimestamp(election.registrationEndTime.toString())}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <NavLink
                      to={`${uint256ToString(election[0])}`}
                      className="w-full flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
                    >
                      Vote Now
                      <svg className="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </NavLink>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default VotingAll;