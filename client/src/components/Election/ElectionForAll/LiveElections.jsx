import React, { useState, useEffect } from "react";
import { getLiveElections, convertToTimestampFromDateTime, uint256ToString, getRegCandidateElection, convertToDateTimeFromTimestamp } from "../../../contract/ContractInteract.js";
import { Loader2, Vote, UserRoundPlus, CalendarCheck, CalendarClock, CalendarX, Clock, Zap } from "lucide-react";

const LiveElections = () => {
  const [electionsVote, setElectionsVote] = useState([]);
  const [electionRegCandidate, setelectionRegCandidate] = useState([]);
  const [loading, setLoading] = useState(true);

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const fetchElections = async () => {
    try {
      const tx = await getLiveElections();
      await sleep(1000);
      const tx2 = await getRegCandidateElection();
      await sleep(1000);
      
      const reg_started_election = await Promise.resolve(tx2);
      setelectionRegCandidate(reg_started_election);
      
      const voting_started_election = await Promise.resolve(tx);
      setElectionsVote(voting_started_election);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching elections:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchElections();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-3 flex items-center justify-center gap-3">
          <Zap className="w-8 h-8 text-yellow-500" />
          Live Elections Dashboard
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          View all currently active elections and registration periods in real-time
        </p>
      </div>
      
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl shadow-sm">
          <Loader2 className="h-10 w-10 animate-spin text-blue-500 mb-4" />
          <p className="text-gray-600 font-medium">Gathering election data...</p>
          <p className="text-sm text-gray-400 mt-1">This may take a moment</p>
        </div>
      ) : (
        <div className="space-y-12">
          {/* Voting Elections Section */}
          <section className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-md overflow-hidden">
            <div className="px-6 py-5 bg-white/80 backdrop-blur-sm border-b flex items-center gap-4">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Vote className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-800">Active Voting</h2>
                <p className="text-sm text-gray-500">Elections currently accepting votes</p>
              </div>
              <span className="ml-auto px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full">
                {electionsVote?.length || 0} Active
              </span>
            </div>
            <div className="p-6">
              {electionsVote?.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {electionsVote.map((election, index) => {
                    const electionDate = election.electionDate ? convertToDateTimeFromTimestamp(election.electionDate.toString()) : "Not specified";
                    const registrationStartTime = election.registrationStartTime ? convertToDateTimeFromTimestamp(election.registrationStartTime.toString()) : "Not specified";
                    const registrationEndTime = election.registrationEndTime ? convertToDateTimeFromTimestamp(election.registrationEndTime.toString()) : "Not specified";

                    return (
                      <div key={index} className="group bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:border-blue-200 transition-all duration-300">
                        <div className="p-5">
                          <div className="flex items-start justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
                              {uint256ToString(election[0])}
                            </h3>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              <Clock className="w-3 h-3 mr-1" />
                              Live
                            </span>
                          </div>
                          
                          <div className="space-y-4">
                            <div>
                              <div className="flex items-center text-sm text-gray-500 mb-1">
                                <CalendarCheck className="w-4 h-4 mr-2 text-gray-400" />
                                Election Date
                              </div>
                              <p className="text-sm font-medium text-gray-800 pl-6">{electionDate}</p>
                            </div>
                            
                            <div className="border-t border-gray-100 pt-4">
                              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                                Registration Period
                              </h4>
                              <div className="space-y-3">
                                <div>
                                  <div className="flex items-center text-xs text-gray-500">
                                    <CalendarClock className="w-3.5 h-3.5 mr-2 text-gray-400" />
                                    Starts
                                  </div>
                                  <p className="text-sm text-gray-700 pl-5.5">{registrationStartTime}</p>
                                </div>
                                <div>
                                  <div className="flex items-center text-xs text-gray-500">
                                    <CalendarX className="w-3.5 h-3.5 mr-2 text-gray-400" />
                                    Ends
                                  </div>
                                  <p className="text-sm text-gray-700 pl-5.5">{registrationEndTime}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="px-5 py-3 bg-gray-50 border-t rounded-b-xl flex justify-end">
                        
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12 bg-white/50 rounded-lg">
                  <Vote className="w-12 h-12 mx-auto text-gray-300 mb-4" />
                  <h3 className="text-lg font-medium text-gray-700 mb-1">No active voting</h3>
                  <p className="text-gray-500 max-w-md mx-auto">
                    There are currently no elections accepting votes. Check back later or view upcoming registration periods below.
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* Registration Elections Section */}
          <section className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-md overflow-hidden">
            <div className="px-6 py-5 bg-white/80 backdrop-blur-sm border-b flex items-center gap-4">
              <div className="p-2 bg-purple-100 rounded-lg">
                <UserRoundPlus className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-800">Active Registration</h2>
                <p className="text-sm text-gray-500">Elections currently accepting candidates</p>
              </div>
              <span className="ml-auto px-3 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded-full">
                {electionRegCandidate?.length || 0} Active
              </span>
            </div>
            <div className="p-6">
              {electionRegCandidate?.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                  {electionRegCandidate.map((election, index) => {
                    const electionDate = election.electionDate ? convertToDateTimeFromTimestamp(election.electionDate.toString()) : "Not specified";
                    const registrationStartTime = election.registrationStartTime ? convertToDateTimeFromTimestamp(election.registrationStartTime.toString()) : "Not specified";
                    const registrationEndTime = election.registrationEndTime ? convertToDateTimeFromTimestamp(election.registrationEndTime.toString()) : "Not specified";

                    return (
                      <div key={index} className="group bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md hover:border-purple-200 transition-all duration-300">
                        <div className="p-5">
                          <div className="flex items-start justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900 line-clamp-1">
                              {uint256ToString(election[0])}
                            </h3>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                              <UserRoundPlus className="w-3 h-3 mr-1" />
                              Registering
                            </span>
                          </div>
                          
                          <div className="space-y-4">
                            <div>
                              <div className="flex items-center text-sm text-gray-500 mb-1">
                                <CalendarCheck className="w-4 h-4 mr-2 text-gray-400" />
                                Election Date
                              </div>
                              <p className="text-sm font-medium text-gray-800 pl-6">{electionDate}</p>
                            </div>
                            
                            <div className="border-t border-gray-100 pt-4">
                              <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                                Registration Period
                              </h4>
                              <div className="space-y-3">
                                <div>
                                  <div className="flex items-center text-xs text-gray-500">
                                    <CalendarClock className="w-3.5 h-3.5 mr-2 text-gray-400" />
                                    Starts
                                  </div>
                                  <p className="text-sm text-gray-700 pl-5.5">{registrationStartTime}</p>
                                </div>
                                <div>
                                  <div className="flex items-center text-xs text-gray-500">
                                    <CalendarX className="w-3.5 h-3.5 mr-2 text-gray-400" />
                                    Ends
                                  </div>
                                  <p className="text-sm text-gray-700 pl-5.5">{registrationEndTime}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="px-5 py-3 bg-gray-50 border-t rounded-b-xl flex justify-between items-center">
                          <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded">
                            Registration open
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12 bg-white/50 rounded-lg">
                  <UserRoundPlus className="w-12 h-12 mx-auto text-gray-300 mb-4" />
                  <h3 className="text-lg font-medium text-gray-700 mb-1">No active registration</h3>
                  <p className="text-gray-500 max-w-md mx-auto">
                    There are currently no elections accepting candidate registrations. Check back later for new opportunities.
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default LiveElections;