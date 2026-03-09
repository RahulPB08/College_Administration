import React from "react";
import { useState, useEffect } from "react";
import {
  getRegCandidateElection,
  uint256ToString,
  convertToDateTimeFromTimestamp,
} from "../../../../contract/ContractInteract.js";
import { NavLink } from "react-router-dom";
import {
  Calendar,
  Clock,
  Award,
  ChevronRight,
  ListChecks,
  CalendarDays,
  Vote,
  Loader
} from "lucide-react";

const RegCandidates = () => {
  const [electionRegCandidate, setelectionRegCandidate] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const tx2 = await getRegCandidateElection();
        const reg_started_election = await Promise.resolve(tx2);
        setelectionRegCandidate(reg_started_election);
      } catch (error) {
        console.error("Error fetching election data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto bg-gray-50 min-h-screen">
      <div className="flex items-center justify-center gap-3 mb-8">
        <Vote size={32} className="text-blue-600" />
        <h2 className="text-2xl font-bold text-blue-700">
          Available Election Registrations
        </h2>
      </div>

      {loading ? (
        <div className="flex justify-center items-center p-12">
          <Loader size={36} className="text-blue-600 animate-spin" />
          <span className="ml-3 text-gray-600 font-medium">Loading elections...</span>
        </div>
      ) : electionRegCandidate.length === 0 ? (
        <div className="text-center p-12 bg-white rounded-xl shadow">
          <Calendar size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 text-lg">No active election registrations found</p>
          <p className="text-gray-500 mt-2">Check back later for upcoming elections</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {electionRegCandidate.map((election, index) => {
            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-xl shadow-md hover:shadow-lg transition overflow-hidden"
              >
                <div className=" text-black p-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Award size={20} />
                    <h3 className="font-semibold text-lg truncate">
                      {uint256ToString(election[0])}
                    </h3>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full">
                    #{index + 1}
                  </span>
                </div>

                <div className="p-5">
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2">
                      <CalendarDays size={18} className="text-blue-600 flex-shrink-0" />
                      <div>
                        <span className="font-medium text-gray-700">Election Date:</span>{" "}
                        <span className="text-gray-900">
                          {convertToDateTimeFromTimestamp(election.electionDate.toString())}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock size={18} className="text-green-600 flex-shrink-0" />
                      <div>
                        <span className="font-medium text-gray-700">Registration Start:</span>{" "}
                        <span className="text-gray-900">
                          {convertToDateTimeFromTimestamp(election.registrationStartTime.toString())}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock size={18} className="text-red-600 flex-shrink-0" />
                      <div>
                        <span className="font-medium text-gray-700">Registration End:</span>{" "}
                        <span className="text-gray-900">
                          {convertToDateTimeFromTimestamp(election.registrationEndTime.toString())}
                        </span>
                      </div>
                    </div>
                  </div>

                  <NavLink
                    to={election[0].toString()}
                    className="flex items-center justify-center w-full gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-lg transition-all font-medium hover:shadow-md"
                  >
                    <ListChecks size={18} />
                    <span>Apply as Candidate</span>
                    <ChevronRight size={16} />
                  </NavLink>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default RegCandidates;