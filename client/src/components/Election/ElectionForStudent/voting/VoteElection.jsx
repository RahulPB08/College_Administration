import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  getCandidate,
  uint256ToString,
  vote,
} from "../../../../contract/ContractInteract.js";
import axios from "axios";
import Cookies from "js-cookie";

const VoteElection = () => {
  const token = Cookies.get("token");
  const { id } = useParams();
  const navigate = useNavigate();
  const [candidates, setCandidates] = useState([]);
  const [profiles, setProfiles] = useState([]);
  const [isVoted, setIsVoted] = useState(false);
  const [voter, setVoter] = useState("");
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [genderInput, setGenderInput] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const email = localStorage.getItem("email");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const tx = await getCandidate(id);
        const candidates = await Promise.resolve(tx);
        setCandidates(candidates);

        const response = await axios.get(`http://localhost:4000/api/profile/${email}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setVoter(response.data.data.rollno);
        await checkVotedOrNot(response.data.data.rollno);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        for (const candidate of candidates) {
          await giveCandidateData(uint256ToString(candidate.id));
        }
      } catch (error) {
        console.error("Error fetching candidate data:", error);
      }
    };
    fetchData();
  }, [candidates]);

  const giveCandidateData = async (id) => {
    const response = await axios.get(
      `http://localhost:4000/api/adminAccessToUser/${id}`,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    setProfiles((prev) => [...prev, response.data[0]]);
  };

  const checkVotedOrNot = async (id2) => {
    try {
      const response = await axios.get(
        `http://localhost:4000/api/adminAccessToUser/${id2}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const isVotedStatus = response.data[0].isvoted.some(
        (election) => election.id === id
      );

      setIsVoted(isVotedStatus);
    } catch (error) {
      console.error("Error checking vote status:", error);
    }
  };

  const handleVote = async () => {
    setVoting(true);
    setErrorMessage("");
    try {
      const gender = genderInput.toLowerCase();
      if (!["male", "female"].includes(gender)) {
        throw new Error("Please select a valid gender");
      }
      const genderCode = gender === "male" ? 0 : 1;

      const voteCheckResponse = await axios.post(
        `http://localhost:4000/api/vote`,
        { email },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log(voteCheckResponse);

      if (voteCheckResponse.data !== true) {
        throw new Error("Vote rate limit exceeded or invalid response");
      }

      const tx = await vote(id, selectedCandidate.rollno, genderCode);
      if (tx) {
        alert(`Vote casted successfully to ${selectedCandidate.name}`);
      }

      await axios.put(
        `http://localhost:4000/api/election/takeVote/${id}`,
        { rollno: voter },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      await checkVotedOrNot(voter);
      setShowPrompt(false);
      navigate(-1);
    } catch (error) {
      console.error("Voting error:", error);
      setErrorMessage(
        error.response?.status === 429
          ? "You can only vote one in  every 20 seconds. Please try again later."
          : error.message || "An error occurred while voting."
      );
    } finally {
      setVoting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-12 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-indigo-800">Election Ballot</h1>
          <p className="mt-2 text-gray-600">Cast your vote for your preferred candidate</p>
          {isVoted && (
            <div className="mt-4 inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                ></path>
              </svg>
              You have already voted in this election
            </div>
          )}
          {errorMessage && (
            <div className="mt-4 inline-flex items-center px-4 py-2 bg-red-100 text-red-800 rounded-full">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                ></path>
              </svg>
              {errorMessage}
            </div>
          )}
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-indigo-600"></div>
            <p className="mt-6 text-indigo-600 font-medium">Loading candidates...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {profiles.map((candidate, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="bg-indigo-600 h-6"></div>
                <div className="p-6">
                  <div className="flex items-center mb-6">
                    <div className="relative">
                      <img
                        src={candidate.profile}
                        alt={candidate.name}
                        className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md"
                      />
                      <div className="absolute bottom-0 right-0 bg-green-500 rounded-full w-4 h-4 border-2 border-white"></div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-xl font-bold text-gray-800">{candidate.name}</h3>
                      <p className="text-indigo-600 font-medium">{candidate.rollno}</p>
                    </div>
                  </div>

                  <div className="mb-6 space-y-2">
                    <div className="flex items-center text-gray-700">
                      <svg
                        className="w-5 h-5 mr-2 text-gray-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        ></path>
                      </svg>
                      {candidate.email}
                    </div>
                    <div className="flex items-center text-gray-700">
                      <svg
                        className="w-5 h-5 mr-2 text-gray-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M9 12h6m-6 4h6m-6-8h6M5 5h14a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z"
                        ></path>
                      </svg>
                      {candidate.branch}
                    </div>
                    <div className="flex items-center text-gray-700">
                      <svg
                        className="w-5 h-5 mr-2 text-gray-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                        ></path>
                      </svg>
                      Year: {candidate.year}
                    </div>
                  </div>

                  {isVoted ? (
                    <div className="bg-gray-100 rounded-lg py-3 px-4 text-center text-gray-500 font-medium">
                      Already Voted
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setSelectedCandidate(candidate);
                        setShowPrompt(true);
                      }}
                      disabled={voting}
                      className={`w-full font-medium py-3 px-4 rounded-lg transition duration-200 flex items-center justify-center ${
                        voting
                          ? "bg-indigo-300 cursor-not-allowed text-white"
                          : "bg-indigo-600 hover:bg-indigo-700 text-white"
                      }`}
                    >
                      <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 2a8 8 0 100 16 8 8 0 000 16z"></path>
                        <path d="M10 5a1 1 0 00-1 1v3H6a1 1 0 100 2h3v3a1 1 0 102 0v-3h3a1 1 0 100-2h-3V6a1 1 0 00-1-1z"></path>
                      </svg>
                      Vote for this candidate
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Confirmation Modal */}
      {showPrompt && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto"
          aria-labelledby="modal-title"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center justify-center min-h-screen px-4 text-center">
            <div
              className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity"
              aria-hidden="true"
            ></div>

            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-indigo-600 h-2"></div>

              <div className="bg-white px-6 pt-5 pb-6">
                <div className="flex items-center mb-6">
                  <img
                    src={selectedCandidate?.profile}
                    alt={selectedCandidate?.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-indigo-100"
                  />
                  <div className="ml-4">
                    <h3 className="text-lg font-bold text-gray-800">Confirm your vote</h3>
                    <p className="text-indigo-600">
                      You are voting for <span className="font-semibold">{selectedCandidate?.name}</span>
                    </p>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Please enter your gender:
                  </label>
                  <div className="mt-1 relative rounded-md shadow-sm">
                    <select
                      value={genderInput}
                      onChange={(e) => setGenderInput(e.target.value)}
                      className="block w-full py-3 pl-3 pr-10 border border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 rounded-md"
                    >
                      <option value="">Select gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    type="button"
                    onClick={() => setShowPrompt(false)}
                    className="inline-flex justify-center px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleVote}
                    disabled={voting || !["male", "female"].includes(genderInput.toLowerCase())}
                    className={`inline-flex justify-center px-4 py-2 text-sm font-medium text-white border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${
                      voting || !["male", "female"].includes(genderInput.toLowerCase())
                        ? "bg-indigo-300 cursor-not-allowed"
                        : "bg-indigo-600 hover:bg-indigo-700"
                    }`}
                  >
                    {voting ? (
                      <>
                        <svg
                          className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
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
                        Processing...
                      </>
                    ) : (
                      "Confirm Vote"
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoteElection;