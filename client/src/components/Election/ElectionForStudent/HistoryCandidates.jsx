import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  uint256ToString,
  getCandidate,
  stringToUint256
} from "../../../contract/ContractInteract";
import { useParams } from "react-router-dom";
import ChatPopup from "../../../ChatBot/ChatPopup";

const HistoryCandidates = () => {
  const email = localStorage.getItem("email");

  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const { rollno } = useParams();

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  const fetchData = async () => {
    const response = await axios.get(
      `http://localhost:4000/api/election/get-candidate/${email}`
    );

    await sleep(1000);
    const candidates = await Promise.all(
      response.data.regForElection.map(async (election) => {
        if (election.status == "Registered") {
          const tx = await getCandidate(uint256ToString(election.id));
          const candidates = await Promise.resolve(tx);
          const candidate = candidates.find((candidate) => {
            return candidate.id == stringToUint256(rollno);
          });
          return { ...election, ...candidate };
        }else{
            return election;
        }
      })
    );
    console.log(candidates);
    setCandidates(candidates);
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if(candidates.length === 0) return;
    // console.log(candidates[2][0]);
  },[candidates]);

  return (
    <div>
      <div
        className="
        bg-gradient-to-r from-blue-500 to-purple-600 text-white text-center py-4 mb-6 rounded-lg shadow-lg"
      >
        Election In which Applied
      </div>
      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-3xl font-bold text-center mb-6">
          History of Election In which You Applied
        </h2>
        <div className="bg-white shadow-lg rounded-lg p-4 mb-6 border">
          {candidates.map((candidate) => (
            <div key={candidate.id} className="mb-4 border-b pb-4">
              <p className="text-lg font-semibold">
                Election Name: {uint256ToString(candidate.id)}
              </p>
              <p className="text-lg font-semibold">
                Status: {candidate.status}
              </p>
              {candidate.resonToremove != "None" && (
                <p className="text-lg font-semibold">
                  Reason to Remove: {candidate.resonToremove}
                </p>
              )}
              {
                candidate[1] && candidate[2] && (
                    <div>
                        total Vote Count: {parseInt(candidate.voteCountMen) + parseInt(candidate.voteCountWomen)}
                    </div>
                )
              }
            </div>
          ))}
        </div>
      </div>
      <ChatPopup/>
    </div>
  );
};

export default HistoryCandidates;
