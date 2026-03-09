import React, { useState, useEffect } from "react";
import {
  endElection,
  getElectionPositionNamesUntilError,
  uint256ToString,
  convertToDateTimeFromTimestamp,
  getElection,
  hasDatePassed,
} from "../../../contract/ContractInteract";
import { useNavigate } from "react-router-dom";

const EndElection = () => {
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const [electionCanBeEnded, setelectionCanBeEnded] = useState([]);
  const [selectedElectionId, setSelectedElectionId] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState(false);
  const navigate = useNavigate();

  const fetchData = async () => {
    const array = await getElectionPositionNamesUntilError();
    await sleep(1000);

    const elections = await Promise.all(
      array.map(async (election) => {
        const formatted = await getElection(election);
        if (formatted.isElectionOver === false) {
          if (
            hasDatePassed(
              convertToDateTimeFromTimestamp(formatted.electionDate.toString())
            )
          ) {
            return null;
          }
          return { formatted, positionId: election };
        } else {
          return null;
        }
      })
    );
    const elections2 = elections.filter((item) => item !== null);
    setelectionCanBeEnded(elections2);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleEndElection = async () => {
    setLoading(true);
    await endElection(selectedElectionId);
    setLoading(false);
    setShowConfirm(false);
    setSuccessMessage(true);
    setTimeout(() => {
      navigate(-1);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">End Election</h1>
          <p className="text-gray-600">Select an election to conclude the voting process</p>
        </div>

        {electionCanBeEnded.length > 0 ? (
          <div className="space-y-4">
            {electionCanBeEnded.map((election, index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">
                      {uint256ToString(election.positionId)}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      Election ID: {election.positionId.toString()}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedElectionId(election.positionId);
                      setShowConfirm(true);
                    }}
                    className="px-5 py-2.5 bg-gradient-to-r from-red-500 to-red-600 text-white font-medium rounded-lg hover:from-red-600 hover:to-red-700 transition-all shadow-sm hover:shadow-md"
                  >
                    End Election
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 text-center">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-gray-900">No elections available</h3>
            <p className="mt-2 text-gray-500">
              There are currently no elections that can be ended.
            </p>
          </div>
        )}

        {/* Confirmation Modal */}
        {showConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
              <div className="p-6 text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                  <svg
                    className="h-6 w-6 text-red-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                </div>
                <h3 className="mt-3 text-lg font-medium text-gray-900">
                  Confirm Election End
                </h3>
                <div className="mt-2 text-sm text-gray-500">
                  <p>This action cannot be undone. Are you sure you want to end this election?</p>
                </div>
                <div className="mt-6 flex justify-center gap-4">
                  <button
                    onClick={() => setShowConfirm(false)}
                    disabled={loading}
                    className="px-5 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleEndElection}
                    disabled={loading}
                    className="px-5 py-2.5 bg-gradient-to-r from-red-500 to-red-600 text-white font-medium rounded-lg hover:from-red-600 hover:to-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all relative"
                  >
                    {loading && (
                      <svg
                        className="animate-spin -ml-1 mr-2 h-4 w-4 text-white inline"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                    )}
                    {loading ? 'Ending...' : 'End Election'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Success Notification */}
        {successMessage && (
          <div className="fixed bottom-4 right-4 z-50">
            <div className="bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg flex items-center animate-fade-in-up">
              <svg
                className="h-6 w-6 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span>Election ended successfully!</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default EndElection;