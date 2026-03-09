import React, { useState, useEffect } from "react";
import {
  getElectionPositionNamesUntilError,
  getElection,
  endElection,
  convertToDateTimeFromTimestamp,
  hasDatePassed,
  uint256ToString
} from "../../../contract/ContractInteract";
import { NavLink } from "react-router-dom";
import { 
  Award, 
  Loader2, 
  ChevronRight, 
  AlertCircle, 
  BarChart4 
} from "lucide-react";

const ElectionResult = () => {
  const [electionData, setElectionData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const list = await getElectionPositionNamesUntilError();
      
      const electionDataResults = await Promise.all(
        list.map(async (position) => {
          const data = await getElection(position);
          
          if (data.isElectionOver) {
            return { position, name: uint256ToString(position) };
          } else {
            const hasElectionDone = await hasDatePassed(
              convertToDateTimeFromTimestamp(data.electionDate.toString())
            );
            
            if (hasElectionDone) {
              await endElection(position);
              const election = await getElection(position);
              if (election.isElectionOver) {
                return { position, name: uint256ToString(position) };
              }
            }
          }
          
          return null;
        })
      );
      
      const filteredData = electionDataResults.filter((item) => item !== null);
      setElectionData(filteredData);
    } catch (error) {
      console.log("Error fetching election data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="max-w-4xl mx-auto p-8 mt-8 bg-white rounded-lg shadow-md">
      <div className="flex items-center justify-center gap-3 mb-6">
        <Award className="text-blue-600 h-8 w-8" />
        <h1 className="text-3xl font-bold text-blue-800">Election Results</h1>
      </div>
      
      {loading ? (
        <div className="flex flex-col justify-center items-center h-40">
          <Loader2 className="h-8 w-8 text-blue-500 animate-spin mb-2" />
          <div className="text-lg text-gray-600">Loading results...</div>
        </div>
      ) : electionData.length === 0 ? (
        <div className="text-center py-10 flex flex-col items-center">
          <AlertCircle className="h-12 w-12 text-gray-400 mb-3" />
          <p className="text-lg text-gray-500">No completed elections are available at this time.</p>
          <p className="mt-2 text-sm text-gray-400">Check back later for upcoming election results.</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {electionData.map((election, index) => (
            <NavLink
              to={`${election.position}`}
              key={index}
              className="block p-5 bg-gradient-to-r from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 border border-blue-200 rounded-lg shadow-sm transition duration-300"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-start gap-3">
                  <BarChart4 className="h-6 w-6 text-blue-600 mt-1" />
                  <div>
                    <h3 className="font-medium text-lg text-blue-800">{election.name}</h3>
                    <p className="text-sm text-blue-600">View complete results</p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-blue-500" />
              </div>
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
};

export default ElectionResult;