import React from "react";
import {
  getElectionPositionNamesUntilError,
  getCandidate,
  uint256ToString,
  getLiveElections,
  getElection,
  stringToUint256,
} from "../../../contract/ContractInteract.js";
import { useState } from "react";
import { useEffect } from "react";
import { NavLink } from "react-router-dom";

const UpdateCandidates = () => {
  const [positions, setPositions] = useState([]);
  const [selectedPosition, setselectedPosition] = useState("");
  const [candidates, setcandidates] = useState([]);
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  useEffect(() => {
    const fetchPositions = async () => {
      // Fetch positions from the contract
      const positions = await getElectionPositionNamesUntilError();
      const arrayInposition = positions.map((position) =>
        uint256ToString(position)
      );
      // setPositions(arrayInposition);
      await sleep(1000); // Wait for 1 second before fetching candidates
      const elections = await getLiveElections();
      const voting_started_election = await Promise.resolve(elections);
      console.log(`object`, voting_started_election);
      const formatted = voting_started_election.map((election) => {
        return uint256ToString(election.positionId);
      });
      console.log("object", formatted);
      const availablePositions = arrayInposition.filter(
        (pos) => !formatted.includes(pos)
      );
      await sleep(1000);
      console.log(`availablePositions`, availablePositions);
      const nonEndedElections = await Promise.all(
        availablePositions.map(async (position) => {
          const election = await getElection(stringToUint256(position));
          if (election.isElectionOver === false) {
            return position;
          }
          return null;
        })
      );
      const availablePositionsForVoting = nonEndedElections.filter(
        (position) => position !== null
      );
  
      console.log(availablePositionsForVoting)
      setPositions(availablePositionsForVoting);
    };
    fetchPositions();
  }, []);

  useEffect(() => {
    const fetchCandidates = async () => {
      if (selectedPosition !== "") {
        const candidates = await getCandidate(selectedPosition);

        setcandidates(candidates);
      }
    };
    fetchCandidates();
  }, [selectedPosition]);

  return (
    <div className="max-w-4xl mx-auto p-8 bg-gradient-to-b from-blue-50 to-white rounded-xl shadow-xl my-8">
      <div className="flex items-center justify-center gap-3 mb-8">
        <div className="p-3 bg-blue-100 rounded-full">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-blue-800">
          Update Candidates
        </h2>
      </div>

      <div className="mb-8 bg-white p-6 rounded-lg shadow-md">
        <label className="block text-lg font-medium text-gray-700 mb-3">
          Select Position
        </label>
        <select
          value={selectedPosition}
          onChange={(e) => setselectedPosition(e.target.value)}
          className="block w-full px-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 text-gray-800 font-medium transition-colors duration-200"
        >
          <option value="">-- Select a Position --</option>
          {positions.map((position, index) => (
            <option key={index} value={position}>
              {position}
            </option>
          ))}
        </select>
      </div>

      {candidates.length > 0 ? (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h3 className="text-xl font-semibold text-blue-700 mb-6 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            Candidates for "{selectedPosition}"
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {candidates.map((candidate, i) => (
              <div
                key={i}
                className="bg-gradient-to-r from-gray-50 to-gray-100 p-5 rounded-lg shadow hover:shadow-md transition-all duration-300 border-l-4 border-blue-500 transform hover:-translate-y-1"
              >
                <NavLink
                  to={`${selectedPosition}/${uint256ToString(candidate.id)}`}
                  className="flex items-center text-blue-600 font-semibold hover:text-blue-800 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                  </svg>
                  Candidate Roll No: {uint256ToString(candidate.id)}
                </NavLink>
              </div>
            ))}
          </div>
        </div>
      ) : (
        selectedPosition && (
          <div className="text-center bg-white p-8 rounded-lg shadow-md">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
            <p className="text-lg text-gray-600">No candidates found for this position.</p>
            <p className="text-sm text-gray-500 mt-2">Try selecting a different position or check back later.</p>
          </div>
        )
      )}
    </div>
  );
};

export default UpdateCandidates;