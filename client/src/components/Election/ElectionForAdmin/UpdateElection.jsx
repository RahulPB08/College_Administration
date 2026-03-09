import React, { useState, useEffect } from "react";
import { ethers } from "ethers";
import {
  getElectionPositionNamesUntilError,
  getElection,
  uint256ToString,
  updateElectionDate,
  updatePositionName,
  updateRegistrationDate,
} from "../../../contract/ContractInteract.js";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const UpdateElection = () => {
  const [positions, setPositions] = useState([]);
  const [selectedPosition, setSelectedPosition] = useState("");
  const [electionData, setElectionData] = useState([]);
  const [electionName, setElectionName] = useState("");
  const [electionDate, setElectionDate] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [newelectionName, setNewelectionName] = useState("");
  const [newelectionDate, setnewelectionDate] = useState("");
  const [newstartDate, setnewstartDate] = useState("");
  const [newendDate, setnewendDate] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const toTimestamp = (val) => {
    if (typeof val === "bigint") return Number(val);
    if (typeof val === "object" && val.toNumber) return val.toNumber();
    if (typeof val === "string") return Number(val);
    return val;
  };

  useEffect(() => {
    const fetchPositions = async () => {
      try {
        setLoading(true);
        const positions = await getElectionPositionNamesUntilError();
        const arrayInposition = positions.map(uint256ToString);
        setPositions(arrayInposition);

        const election_info = await Promise.all(
          positions.map(async (position) => {
            const election = await getElection(position);
            return {
              position: uint256ToString(position),
              winnerId: election.winnerId.toString(),
              isElectionOver: election.isElectionOver,
              electionDate: new Date(toTimestamp(election.electionDate) * 1000),
              registrationStartTime: new Date(
                toTimestamp(election.registrationStartTime) * 1000
              ),
              registrationEndTime: new Date(
                toTimestamp(election.registrationEndTime) * 1000
              ),
            };
          })
        );

        setElectionData(election_info);
        toast.success("Election data loaded successfully");
      } catch (error) {
        toast.error("Failed to fetch election positions");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPositions();
  }, []);

  useEffect(() => {
    if (!selectedPosition) return;
    const selected = electionData.find((e) => e.position === selectedPosition);
    if (selected) {
      const formatDate = (date) => date.toISOString().split("T")[0];
      setElectionName(selected.position);
      setElectionDate(formatDate(selected.electionDate));
      setStartDate(formatDate(selected.registrationStartTime));
      setEndDate(formatDate(selected.registrationEndTime));
      setNewelectionName(selected.position);
      setnewelectionDate(formatDate(selected.electionDate));
      setnewstartDate(formatDate(selected.registrationStartTime));
      setnewendDate(formatDate(selected.registrationEndTime));
    }
  }, [selectedPosition, electionData]);

  const today = new Date().toISOString().split("T")[0];
  const isElectionStartedOrOver = new Date(electionDate) <= new Date();

  const handleUpdate = async () => {
    if (isElectionStartedOrOver) {
      toast.warning(
        "Voting is ongoing or election is over. Update not allowed."
      );
      return;
    }

    const objElection = {
      name: electionName,
      regStartDate:startDate ,
      regEndDate: endDate,
      electionDate: electionDate,
    };

    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    try {
      setLoading(true);

      if (newelectionName === electionName) {
        if (newstartDate !== startDate || newendDate !== endDate) {
          await updateRegistrationDate(
            newelectionName,
            newstartDate,
            newendDate
          );
          toast.success("Registration dates updated successfully");
          objElection.regStartDate = newstartDate;
          objElection.regEndDate = newendDate;
        }
        if (newelectionDate !== electionDate) {
          await sleep(1000);
          await updateElectionDate(selectedPosition, newelectionDate);
          toast.success("Election date updated successfully");
          objElection.electionDate = newelectionDate;
        }
      } else {
        await updatePositionName(selectedPosition, newelectionName);
        toast.success("Position name updated successfully");
        await sleep(1000);
        if (newstartDate !== startDate || newendDate !== endDate) {
          await updateRegistrationDate(
            newelectionName,
            newstartDate,
            newendDate
          );
          toast.success("Registration dates updated successfully");
          objElection.regStartDate = newstartDate;
          objElection.regEndDate = newendDate;
        }
        if (newelectionDate !== electionDate) {
          await sleep(1000);
          await updateElectionDate(newelectionName, newelectionDate);
          toast.success("Election date updated successfully");
          objElection.electionDate = newelectionDate;
        }
      }

      toast.success("✅ Election updated successfully!");
      setConfirm(false);
      const response=await fetch("http://localhost:4000/api/election/send-email-update", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: objElection.name,
          regStartDate: objElection.regStartDate,
          regEndDate: objElection.regEndDate,
          electionDate: objElection.electionDate,
        }),
      })
    } catch (err) {
      console.error(err);
      toast.error("❌ Error updating election");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        <div className="">
          <h1 className="text-2xl font-bold">Update Election Details</h1>
          <p className="mt-1 opacity-90">
            Modify existing election parameters and dates
          </p>
        </div>

        <div className="p-6">
          {loading && !selectedPosition ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Election Position
                </label>
                <select
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  value={selectedPosition}
                  onChange={(e) => {
                    setSelectedPosition(e.target.value);
                    setConfirm(false);
                  }}
                >
                  <option value="">Select Position</option>
                  {positions.map((position, idx) => (
                    <option key={idx} value={position}>
                      {position}
                    </option>
                  ))}
                </select>
              </div>

              {selectedPosition && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Election Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={newelectionName}
                        onChange={(e) => setNewelectionName(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Election Date
                      </label>
                      <input
                        type="date"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={newelectionDate}
                        onChange={(e) => setnewelectionDate(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Registration Start Date
                      </label>
                      <input
                        type="date"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={newstartDate}
                        onChange={(e) => setnewstartDate(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Registration End Date
                      </label>
                      <input
                        type="date"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        value={newendDate}
                        onChange={(e) => setnewendDate(e.target.value)}
                      />
                    </div>
                  </div>

                  {isElectionStartedOrOver && (
                    <div className="p-3 bg-yellow-50 text-yellow-700 rounded-lg mb-6 border border-yellow-200">
                      <p className="font-medium">⚠️ Election Status</p>
                      <p>
                        Voting is ongoing or election is over. Update not
                        allowed.
                      </p>
                    </div>
                  )}

                  {!confirm && !isElectionStartedOrOver && (
                    <button
                      type="button"
                      onClick={() => setConfirm(true)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition duration-200 shadow-md"
                    >
                      Review Changes
                    </button>
                  )}

                  {confirm && (
                    <div className="border border-gray-200 rounded-lg p-6 mb-6 bg-gray-50">
                      <h3 className="font-semibold text-lg mb-4 border-b pb-2">
                        Confirm Changes
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                        <div className="bg-white p-3 rounded-lg shadow-sm">
                          <p className="text-sm text-gray-500">Current Name</p>
                          <p className="font-medium">{electionName}</p>
                        </div>
                        <div className="bg-white p-3 rounded-lg shadow-sm">
                          <p className="text-sm text-gray-500">New Name</p>
                          <p className="font-medium text-blue-600">
                            {newelectionName}
                          </p>
                        </div>
                        <div className="bg-white p-3 rounded-lg shadow-sm">
                          <p className="text-sm text-gray-500">
                            Current Election Date
                          </p>
                          <p className="font-medium">{electionDate}</p>
                        </div>
                        <div className="bg-white p-3 rounded-lg shadow-sm">
                          <p className="text-sm text-gray-500">
                            New Election Date
                          </p>
                          <p className="font-medium text-blue-600">
                            {newelectionDate}
                          </p>
                        </div>
                        <div className="bg-white p-3 rounded-lg shadow-sm">
                          <p className="text-sm text-gray-500">
                            Current Registration Period
                          </p>
                          <p className="font-medium">
                            {startDate} to {endDate}
                          </p>
                        </div>
                        <div className="bg-white p-3 rounded-lg shadow-sm">
                          <p className="text-sm text-gray-500">
                            New Registration Period
                          </p>
                          <p className="font-medium text-blue-600">
                            {newstartDate} to {newendDate}
                          </p>
                        </div>
                      </div>
                      <div className="flex space-x-4">
                        <button
                          type="button"
                          onClick={() => setConfirm(false)}
                          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition duration-200"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={handleUpdate}
                          disabled={loading}
                          className={`flex-1 px-4 py-2 rounded-lg font-medium text-white transition duration-200 ${
                            loading
                              ? "bg-blue-400"
                              : "bg-blue-600 hover:bg-blue-700"
                          }`}
                        >
                          {loading ? (
                            <span className="flex items-center justify-center">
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
                                  d="M4 12a8 8 0 018-8v8H4z"
                                ></path>
                              </svg>
                              Updating...
                            </span>
                          ) : (
                            "Confirm Update"
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
};

export default UpdateElection;
// import React, { useState } from "react";
// import { ethers } from "ethers";
// import {
//   getElectionPositionNamesUntilError,
//   getElection,
//   uint256ToString,
//   updateElectionDate,
//   updatePositionName,
//   updateRegistrationDate,
// } from "../../../contract/ContractInteract.js";
// import { useEffect } from "react";
// import { all } from "axios";

// const UpdateElection = () => {
//   const [electionName, setElectionName] = useState("");
//   const [electionDate, setElectionDate] = useState("");
//   const [startDate, setStartDate] = useState("");
//   const [endDate, setEndDate] = useState("");
//   const [allElection, setallElection] = useState("");

//   const [positions, setPositions] = useState([]);
//   const [selectedPosition, setSelectedPosition] = useState("");
//   const [newelectionName, setNewelectionName] = useState("");
//   const [newelectionDate, setnewelectionDate] = useState("");
//   const [newstartDate, setnewstartDate] = useState("");
//   const [newendDate, setnewendDate] = useState("");
//   const toTimestamp = (val) => {
//     if (typeof val === "bigint") return Number(val);
//     if (typeof val === "object" && val.toNumber) return val.toNumber();
//     if (typeof val === "string") return Number(val);
//     return val;
//   };

//   useEffect(() => {
//     const fetchPositions = async () => {
//       const positions = await getElectionPositionNamesUntilError();
//       const arrayInposition = positions.map((position) => {
//         return uint256ToString(position);
//       });
//       setPositions(arrayInposition);
//       const election_info1 = positions.map(async (position) => {
//         const election = await getElection(position);
//         console.log(election);
//         console.log("Winner ID:", election.winnerId.toString());
//         console.log("Is Over:", election.isElectionOver);
//         console.log("Candidates:", election.candidates);
//         console.log("Election Date:", election.electionDate);
//         console.log(
//           "Registration Start:",
//           new Date(
//             toTimestamp(election.registrationStartTime) * 1000
//           ).toUTCString()
//         );
//         console.log(
//           "Registration End:",
//           new Date(
//             toTimestamp(election.registrationEndTime) * 1000
//           ).toUTCString()
//         );
//         const formatted_election = {
//           position: uint256ToString(position),
//           winnerId: election.winnerId.toString(),
//           isElectionOver: election.isElectionOver,
//           electionDate: new Date(
//             toTimestamp(election.electionDate) * 1000
//           ).toUTCString(),
//           registrationStartTime: new Date(
//             toTimestamp(election.registrationStartTime) * 1000
//           ).toUTCString(),
//           registrationEndTime: new Date(
//             toTimestamp(election.registrationEndTime) * 1000
//           ).toUTCString(),
//         };
//         return formatted_election;
//       });
//       const election_info = await Promise.all(election_info1);
//       // console.log(election_info);
//       setallElection(election_info);
//     };

//     fetchPositions();
//   }, []);

//   useEffect(() => {
//     if (allElection) {
//       console.log("Updated allElection:", allElection);
//     }
//   }, [allElection]);
//   useEffect(() => {
//     if (!selectedPosition) return;
//     const selected = allElection.find((e) => e.position === selectedPosition);
//     if (selected) {
//       setNewelectionName(selected.position); // assuming election name is same as position for now
//       setnewelectionDate(
//         new Date(selected.electionDate).toISOString().split("T")[0]
//       );
//       setnewstartDate(
//         new Date(selected.registrationStartTime).toISOString().split("T")[0]
//       );
//       setnewendDate(
//         new Date(selected.registrationEndTime).toISOString().split("T")[0]
//       );
//       setElectionName(selected.position); // assuming election name is same as position for now
//       setElectionDate(
//         new Date(selected.electionDate).toISOString().split("T")[0]
//       );
//       setStartDate(
//         new Date(selected.registrationStartTime).toISOString().split("T")[0]
//       );
//       setEndDate(
//         new Date(selected.registrationEndTime).toISOString().split("T")[0]
//       );
//     }
//   }, [selectedPosition]);

//   const handleUpdate = async (
//     newelectionDate,
//     newstartDate,
//     newendDate,
//     selectedPosition,
//     newelectionName
//   ) => {
//     const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
//     console.log(
//       newelectionDate,
//       newstartDate,
//       newendDate,
//       selectedPosition,
//       newelectionName
//     );
//     if (newelectionName == electionName) {
//       console.log(!(newstartDate == startDate) || !(newendDate == endDate));
//       if (!(newstartDate == startDate) || !(newendDate == endDate)) {
//         console.log("Registration Date is different");
//         // if (!(newendDate == endDate)) {
//         //   await updateRegistrationDate(selectedPosition, startDate, newendDate);
//         // }
//         // if (!(newstartDate == startDate)) {
//         //   await updateRegistrationDate(selectedPosition, newstartDate, endDate);
//         // }
//         await updateRegistrationDate(newelectionName, newstartDate, newendDate);
//       }
//       if (!(newelectionDate == electionDate)) {
//         console.log("Election Date is different");
//         await sleep(1000);
//         await updateElectionDate(selectedPosition, newelectionDate);
//       }
//     } else {
//       await updatePositionName(selectedPosition, newelectionName);

//       await sleep(1000); // Sleep for 1 second (1000 milliseconds)

//       if (!(newstartDate == startDate) || !(newendDate == endDate)) {
//         console.log(!(newendDate == endDate));
//         console.log(!(newstartDate == startDate));
//         // if (!(newendDate == endDate)) {
//         //   await updateRegistrationDate(newelectionName, startDate, newendDate);
//         //   await sleep(1000);
//         // }
//         // if (!(newstartDate == startDate)) {
//         //     await sleep(1000);
//         //   await updateRegistrationDate(newelectionName, newstartDate, endDate);
//         // }
//         await updateRegistrationDate(newelectionName, newstartDate, newendDate);
//       }
//       if (!(newelectionDate == electionDate)) {
//         console.log("Election Date is different");
//         await sleep(1000);
//         await updateElectionDate(newelectionName, newelectionDate);
//       }
//     }
//   };

//   return (
//     <div>
//       <h1>Update Election</h1>
//       <form>
//         <select
//           value={selectedPosition}
//           onChange={(e) => setSelectedPosition(e.target.value)}
//         >
//           <option value="">Select Position</option>
//           {positions.map((position, index) => (
//             <option key={index} value={position}>
//               {position}
//             </option>
//           ))}
//         </select>
//         <input
//           type="text"
//           placeholder="New Election Name"
//           value={newelectionName}
//           onChange={(e) => setNewelectionName(e.target.value)}
//         />
//         <input
//           type="Date"
//           placeholder="New Election Date"
//           value={newelectionDate}
//           onChange={(e) => setnewelectionDate(e.target.value)}
//         />
//         <input
//           type="Date"
//           placeholder="New Start Date"
//           value={newstartDate}
//           onChange={(e) => setnewstartDate(e.target.value)}
//         />
//         <input
//           type="Date"
//           placeholder="New End Date"
//           value={newendDate}
//           onChange={(e) => setnewendDate(e.target.value)}
//         />
//         <button
//           type="button"
//           onClick={() =>
//             handleUpdate(
//               newelectionDate,
//               newstartDate,
//               newendDate,
//               selectedPosition,
//               newelectionName
//             )
//           }
//         >
//           Update Election
//         </button>
//       </form>
//     </div>
//   );
// };

// export default UpdateElection;
