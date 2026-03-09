import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getElection, convertToDateTimeFromTimestamp, uint256ToString } from '../../../contract/ContractInteract';
import axios from 'axios';
import { 
  Trophy,
  Calendar,
  User,
  Users,
  CheckCircle2,
  Clock,
  Mail,
  Building2,
  ArrowLeft
} from 'lucide-react';
import { NavLink } from 'react-router-dom';

const EachElectionResult = () => {
  const { election } = useParams();
  const token = localStorage.getItem("token");
  const [electionResult, setElectionResult] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const electionData = await getElection(election);
    
      const resolvedCandidates = await Promise.all(
        electionData.candidates.map(async (candidate) => {
          const response = await axios.get(
            `http://localhost:4000/api/adminAccessToUser/${uint256ToString(candidate.id)}`,
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          );
          
          return {
            name: response.data[0].name,
            email: response.data[0].email,
            branch: response.data[0].branch,
            img: response.data[0].profile,
            id: uint256ToString(candidate.id),
            voteCountMen: candidate.voteCountMen.toString(),
            voteCountWomen: candidate.voteCountWomen.toString(),
            totalVotes: parseInt(candidate.voteCountMen.toString()) + parseInt(candidate.voteCountWomen.toString())
          };
        })
      );

      // Sort candidates by total votes (highest first)
      const sortedCandidates = resolvedCandidates.sort((a, b) => b.totalVotes - a.totalVotes);
    
      setElectionResult({
        electionName: uint256ToString(election),
        winnerId: uint256ToString(electionData.winnerId),
        candidates: sortedCandidates,
        electionDate: convertToDateTimeFromTimestamp(electionData.electionDate.toString()),
        isElectionOver: electionData.isElectionOver,
        isRegistrationOver: electionData.isRegistrationOver,
        registrationEndDate: convertToDateTimeFromTimestamp(electionData.registrationEndTime.toString()),
        registrationStartDate: convertToDateTimeFromTimestamp(electionData.registrationStartTime.toString()),
      });
    } catch (error) {
      console.error("Error fetching election data:", error);
    } finally {
      setLoading(false);
    }
  };
    
  useEffect(() => {
    fetchData();
  }, [election]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-8 flex flex-col items-center justify-center h-64">
        <div className="animate-pulse flex flex-col items-center">
          <div className="h-8 w-64 bg-gray-200 rounded mb-4"></div>
          <div className="h-32 w-full bg-gray-200 rounded mb-6"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
            <div className="h-40 bg-gray-200 rounded"></div>
            <div className="h-40 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!electionResult) return null;

  // Find the winner candidate
  const winnerCandidate = electionResult.candidates.find(
    candidate => candidate.id === electionResult.winnerId
  );

  return (
    <div className="max-w-4xl mx-auto p-6 mt-8">
      <NavLink to="/election-result" className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6">
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to all elections
      </NavLink>
      
      <h2 className="text-3xl font-bold text-center mb-6 text-blue-800">
        {electionResult.electionName}
      </h2>
    
      <div className="bg-white shadow-lg rounded-lg p-6 mb-8 border border-blue-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center">
            <Calendar className="text-blue-600 h-5 w-5 mr-2 flex-shrink-0" />
            <div>
              <p className="text-sm text-gray-500">Election Date</p>
              <p className="font-medium">{electionResult.electionDate}</p>
            </div>
          </div>
          
          <div className="flex items-center">
            <Clock className="text-blue-600 h-5 w-5 mr-2 flex-shrink-0" />
            <div>
              <p className="text-sm text-gray-500">Registration Period</p>
              <p className="font-medium">{electionResult.registrationStartDate} — {electionResult.registrationEndDate}</p>
            </div>
          </div>
          
          <div className="flex items-center">
            <CheckCircle2 className="text-blue-600 h-5 w-5 mr-2 flex-shrink-0" />
            <div>
              <p className="text-sm text-gray-500">Status</p>
              <p className="font-medium">
                <span className={`px-2 py-1 rounded-full text-xs ${
                  electionResult.isElectionOver ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"
                }`}>
                  {electionResult.isElectionOver ? "Completed" : "Ongoing"}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {winnerCandidate && electionResult.isElectionOver && (
        <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-lg p-6 mb-8 shadow-md">
          <h3 className="text-xl font-bold flex items-center text-green-800 mb-4">
            <Trophy className="h-6 w-6 mr-2 text-yellow-500" />
            Winner
          </h3>
          
          <div className="flex items-center gap-4">
            <img
              src={winnerCandidate.img}
              alt={winnerCandidate.name}
              className="w-20 h-20 rounded-full object-cover border-4 border-green-300"
            />
            <div>
              <p className="text-xl font-bold text-green-800">{winnerCandidate.name}</p>
              <p className="text-sm flex items-center mt-1">
                <Building2 className="h-4 w-4 text-gray-500 mr-1" />
                {winnerCandidate.branch}
              </p>
              <p className="text-sm flex items-center mt-1">
                <Mail className="h-4 w-4 text-gray-500 mr-1" />
                {winnerCandidate.email}
              </p>
              <div className="mt-2 text-sm text-gray-600">
                <span className="mr-4 inline-flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  Total: {winnerCandidate.totalVotes}
                </span>
                <span className="mr-2">
                  👨 {winnerCandidate.voteCountMen}
                </span>
                <span>
                  👩 {winnerCandidate.voteCountWomen}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    
      <h3 className="text-2xl font-semibold mb-4 text-blue-800 flex items-center">
        <Users className="h-6 w-6 mr-2" />
        All Candidates
        <span className="ml-2 text-sm bg-gray-100 text-gray-700 px-2 py-1 rounded-full">
          {electionResult.candidates.length}
        </span>
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {electionResult.candidates.map((candidate, index) => (
          <div
            key={index}
            className={`p-5 rounded-lg shadow-md transition-all ${
              candidate.id === electionResult.winnerId
                ? "border-2 border-green-500 bg-green-50"
                : "border border-gray-200 bg-white hover:border-blue-200 hover:bg-blue-50"
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="relative">
                <img
                  src={candidate.img}
                  alt={candidate.name}
                  className={`w-16 h-16 rounded-full object-cover ${
                    candidate.id === electionResult.winnerId
                      ? "border-2 border-green-500"
                      : "border border-gray-200"
                  }`}
                />
                {candidate.id === electionResult.winnerId && (
                  <Trophy className="absolute -top-2 -right-2 h-6 w-6 text-yellow-500 bg-white rounded-full p-1" />
                )}
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <p className="text-lg font-semibold">{candidate.name}</p>
                  <p className="text-sm font-medium bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                    Rank #{index + 1}
                  </p>
                </div>
                
                <p className="text-sm text-gray-600 flex items-center mt-1">
                  <Building2 className="h-3 w-3 mr-1" /> {candidate.branch}
                </p>
                <p className="text-sm text-gray-600 flex items-center mt-1">
                  <Mail className="h-3 w-3 mr-1" /> {candidate.email}
                </p>
                
                <div className="flex justify-between mt-3 text-sm border-t pt-2">
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-1 text-blue-600" />
                    <span>{candidate.voteCountMen} men</span>
                  </div>
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-1 text-pink-600" />
                    <span>{candidate.voteCountWomen} women</span>
                  </div>
                  <div className="font-medium">
                    Total: {candidate.totalVotes}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EachElectionResult;