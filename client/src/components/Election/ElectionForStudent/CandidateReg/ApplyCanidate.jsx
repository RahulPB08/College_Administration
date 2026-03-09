import React, { useEffect, useState } from "react";
import {
  addCandidate,
  uint256ToString,
  convertToDateTimeFromTimestamp,
} from "../../../../contract/ContractInteract.js";
import Cookies from "js-cookie";
import { useParams, useNavigate } from "react-router-dom";
import { getElection } from "../../../../contract/ContractInteract.js";
import axios from "axios";
import { 
  Calendar, 
  Clock, 
  User, 
  CheckCircle, 
  AlertCircle, 
  ArrowLeft, 
  Award,
  XCircle 
} from "lucide-react";

const ApplyCanidate = () => {
  const [electionName, setElectionName] = useState("");
  const [idCandidate, setidCandidate] = useState("");
  const [candidateObjetId, setcandidateObjetId] = useState("");
  const [electionRegCandidate, setelectionRegCandidate] = useState([]);
  const token = Cookies.get("token");
  const { id } = useParams();
  const email = localStorage.getItem("email");
  const [isRegistred, setisRegistred] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const tx2 = await getElection(id);
      const reg_started_election = await Promise.resolve(tx2);
      setelectionRegCandidate(reg_started_election);
      const response = await axios.get(
        `http://localhost:4000/api/profile/${email}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      console.log(response.data.data.rollno);
      setidCandidate(response.data.data.rollno);
      if (response.data.data.regForElection?.length > 0) {
        const isRegistred = response.data.data.regForElection.find((election) => {
          return election.id == `${id}`;
        });
        if (isRegistred) {
          setisRegistred(true);
        }
      }
    };
    fetchData();
  }, []);

  const checkCandidateRate = async () => {
    try {
      const response = await axios.post(
        "http://localhost:4000/api/regCandidateRateCheck",
        { email },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      return response.data === true;
    } catch (error) {
      console.error("Error checking candidate rate:", error);
      return false;
    }
  };

  const RegCandidate = async () => {
    setLoading(true);
    setErrorMessage("");

    const isEligible = await checkCandidateRate();
    if (!isEligible) {
      setErrorMessage("You are not eligible to register as a candidate.");
      setLoading(false);
      return;
    }

    const tx = await addCandidate(id, idCandidate);
    if (tx) {
      const response = await axios.put(
        `http://localhost:4000/api/election/add-candidateblockchain`,
        {
          electionId: id,
          candidateId: idCandidate,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      const isRegistred = response.data.user.regForElection.find(
        (election) => election.id == id
      );
      if (isRegistred) {
        setisRegistred(true);
        setSuccessMessage("Candidate Registered Successfully!");
        setTimeout(() => {
          navigate(-1);
        }, 2000);
      }
    }
    setLoading(false);
    setShowConfirm(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors duration-200 mb-6 font-semibold"
        >
          <ArrowLeft size={20} />
          Back to Elections
        </button>

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Award size={36} className="text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-800">Candidate Registration</h1>
        </div>

        {/* Election Details Card */}
        <div className="bg-gray-50 p-6 rounded-xl shadow-sm mb-8 border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-4 border-b border-gray-200 pb-2">Election Details</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Calendar size={20} className="text-blue-500 flex-shrink-0" />
              <div>
                <span className="font-medium text-gray-600">Election Name:</span>
                <span className="ml-2 font-semibold text-gray-900">{uint256ToString(id)}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Calendar size={20} className="text-blue-500 flex-shrink-0" />
              <div>
                <span className="font-medium text-gray-600">Election Date:</span>
                <span className="ml-2 text-gray-900">
                  {electionRegCandidate && electionRegCandidate[3]
                    ? new Date(Number(electionRegCandidate[3]) * 1000).toLocaleDateString()
                    : "Loading..."}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock size={20} className="text-blue-500 flex-shrink-0" />
              <div>
                <span className="font-medium text-gray-600">Registration Start:</span>
                <span className="ml-2 text-gray-900">
                  {electionRegCandidate && electionRegCandidate[4]
                    ? new Date(Number(electionRegCandidate[4]) * 1000).toLocaleDateString()
                    : "Loading..."}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock size={20} className="text-blue-500 flex-shrink-0" />
              <div>
                <span className="font-medium text-gray-600">Registration End:</span>
                <span className="ml-2 text-gray-900">
                  {electionRegCandidate && electionRegCandidate[5]
                    ? new Date(Number(electionRegCandidate[5]) * 1000).toLocaleDateString()
                    : "Loading..."}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <User size={20} className="text-blue-500 flex-shrink-0" />
              <div>
                <span className="font-medium text-gray-600">Your ID:</span>
                <span className="ml-2 text-gray-900">{idCandidate || "Loading..."}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Error Message Toast */}
        {errorMessage && (
          <div className="fixed bottom-6 right-6 bg-red-600 text-white px-5 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-slide-in max-w-sm">
            <XCircle size={24} />
            <span className="font-medium">{errorMessage}</span>
          </div>
        )}

        {/* Action Button */}
        <div className="flex justify-center mt-8">
          {!isRegistred ? (
            <button
              onClick={() => setShowConfirm(true)}
              disabled={loading}
              className={`flex items-center gap-3 px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 ${
                loading
                  ? "bg-blue-300 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105"
              }`}
            >
              <Award size={24} />
              {loading ? "Registering..." : "Register as Candidate"}
            </button>
          ) : (
            <div className="flex items-center gap-3 px-8 py-3 bg-green-600 text-white rounded-lg shadow-lg font-semibold text-lg">
              <CheckCircle size={24} />
              Successfully Registered as Candidate
            </div>
          )}
        </div>

        {/* Confirmation Modal */}
        {showConfirm && (
          <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 backdrop-blur-sm">
            <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md text-center">
              <AlertCircle size={56} className="mx-auto mb-4 text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Confirm Registration</h2>
              <p className="mb-6 text-gray-600 text-lg">Are you sure you want to register as a candidate for this election?</p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={RegCandidate}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md flex items-center gap-2 font-semibold"
                >
                  <CheckCircle size={20} />
                  Yes, Register
                </button>
                <button
                  onClick={() => setShowConfirm(false)}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Success Toast */}
        {successMessage && (
          <div className="fixed bottom-6 right-6 bg-green-600 text-white px-5 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-slide-in max-w-sm">
            <CheckCircle size={24} />
            <span className="font-medium">{successMessage}</span>
          </div>
        )}

        {/* Fullscreen Loader */}
        {loading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 backdrop-blur-sm">
            <div className="bg-white text-gray-800 px-10 py-6 rounded-xl shadow-2xl flex items-center gap-4">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-600"></div>
              <span className="font-semibold text-lg">Registering candidate...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ApplyCanidate;