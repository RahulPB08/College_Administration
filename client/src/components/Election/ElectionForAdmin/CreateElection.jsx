import React, { useState, useEffect } from "react";
import { createElection } from "../../../contract/ContractInteract.js";

const CreateElection = () => {
  const [electionName, setElectionName] = useState("");
  const [electionDate, setElectionDate] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [warning, setWarning] = useState("");
  const [isValid, setIsValid] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const today = new Date().toISOString().split("T")[0];

  useEffect(() => {
    const validateDates = () => {
      if (!startDate || !endDate || !electionDate) {
        setIsValid(false);
        return;
      }

      const s = new Date(startDate);
      const e = new Date(endDate);
      const el = new Date(electionDate);
      const now = new Date(today);

      if (s <= now) {
        setWarning("Start date must be after today.");
        setIsValid(false);
        return;
      }
      if (e <= s) {
        setWarning("End date must be after Start date.");
        setIsValid(false);
        return;
      }
      if (el <= e) {
        setWarning("Election date must be after end date.");
        setIsValid(false);
        return;
      }

      setWarning("");
      setIsValid(true);
    };

    validateDates();
  }, [startDate, endDate, electionDate]);

  const handleCreateClick = async () => {
    if (!confirmed) {
      setConfirmed(true);
      return;
    }

    setLoading(true);
    setSuccessMsg("");

    try {
      const tx = await createElection(
        electionName,
        electionDate,
        startDate,
        endDate
      );
      console.log(tx);
      setSuccessMsg("✅ Election created successfully!");
      const response=await fetch("http://localhost:4000/api/election/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name:electionName,
          regStartDate:startDate,
          regEndDate:endDate,
          electionDate:electionDate,
        }),
      });
      const data = await response.json();

      // Reset fields
      setElectionName("");
      setElectionDate("");
      setStartDate("");
      setEndDate("");
      setConfirmed(false);
    } catch (err) {
      console.error(err);
      alert("Error creating election");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto my-8 p-8 pt-20 bg-white rounded-2xl shadow-xl border border-gray-100">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800">Create New Election</h2>
        <p className="text-gray-600 mt-2">Set up a new voting process with the following details</p>
      </div>

      <div className="bg-blue-50 p-4 rounded-lg mb-6">
        <h3 className="font-semibold text-blue-800 mb-2">Election Rules</h3>
        <ul className="space-y-1 text-sm text-blue-700">
          <li className="flex items-start">
            <svg className="h-4 w-4 mt-0.5 mr-2 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Start date must be after today</span>
          </li>
          <li className="flex items-start">
            <svg className="h-4 w-4 mt-0.5 mr-2 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>End date must be after start date</span>
          </li>
          <li className="flex items-start">
            <svg className="h-4 w-4 mt-0.5 mr-2 text-blue-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Election date must be after end date</span>
          </li>
        </ul>
      </div>

      {successMsg && (
        <div className="mb-6 p-3 bg-green-100 border border-green-200 text-green-800 rounded-lg text-sm flex items-center">
          <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          {successMsg}
        </div>
      )}

      <form className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Election Name</label>
          <input
            type="text"
            placeholder="e.g. Presidential Election 2023"
            value={electionName}
            onChange={(e) => setElectionName(e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Reg. Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              min={today}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Reg. End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              min={startDate || today}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Election Date</label>
            <input
              type="date"
              value={electionDate}
              onChange={(e) => setElectionDate(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
              min={endDate || today}
            />
          </div>
        </div>

        {warning && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-start">
            <svg className="h-5 w-5 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <span>{warning}</span>
          </div>
        )}

        {confirmed && isValid && (
          <div className="border border-gray-200 p-5 rounded-xl bg-gray-50">
            <h3 className="font-semibold text-lg text-gray-800 mb-3">Confirm Election Details</h3>
            <div className="space-y-2">
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-600">Name:</span>
                <span className="font-medium">{electionName}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-600">Start Date:</span>
                <span className="font-medium">{startDate}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-2">
                <span className="text-gray-600">End Date:</span>
                <span className="font-medium">{endDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Election Date:</span>
                <span className="font-medium">{electionDate}</span>
              </div>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={handleCreateClick}
          disabled={!isValid || loading}
          className={`w-full py-3 px-4 rounded-xl font-semibold text-white transition-all flex items-center justify-center ${
            isValid && !loading
              ? "bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 shadow-md hover:shadow-lg"
              : "bg-gray-300 cursor-not-allowed"
          }`}
        >
          {loading ? (
            <>
              <svg
                className="animate-spin h-5 w-5 mr-2 text-white"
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
                  d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 00-8 8z"
                ></path>
              </svg>
              Processing...
            </>
          ) : confirmed ? (
            "Confirm & Submit Election"
          ) : (
            "Create Election"
          )}
        </button>
      </form>
    </div>
  );
};

export default CreateElection;