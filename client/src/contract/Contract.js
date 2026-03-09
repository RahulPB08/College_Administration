export const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
export const abi = [
    {
        "type": "constructor",
        "inputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "addCandidate",
        "inputs": [
            {
                "name": "position",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "id",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "addComplaintCid",
        "inputs": [
            {
                "name": "cid",
                "type": "string",
                "internalType": "string"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "complaintCIDs",
        "inputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "string",
                "internalType": "string"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "complaintTimestamps",
        "inputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "createElection",
        "inputs": [
            {
                "name": "position",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "electionDate",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "registrationStartTime",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "registrationEndTime",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "deleteCandidate",
        "inputs": [
            {
                "name": "position",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "candidateId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "endElection",
        "inputs": [
            {
                "name": "position",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "getCandidates",
        "inputs": [
            {
                "name": "position",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "tuple[]",
                "internalType": "struct Election.Candidate[]",
                "components": [
                    {
                        "name": "id",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "voteCountMen",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "voteCountWomen",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getComplaints",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "string[]",
                "internalType": "string[]"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getElectionPositionName",
        "inputs": [
            {
                "name": "index",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getElectionResult",
        "inputs": [
            {
                "name": "position",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "tuple",
                "internalType": "struct Election.Position",
                "components": [
                    {
                        "name": "winnerId",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "candidates",
                        "type": "tuple[]",
                        "internalType": "struct Election.Candidate[]",
                        "components": [
                            {
                                "name": "id",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "voteCountMen",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "voteCountWomen",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "isElectionOver",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "electionDate",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "registrationStartTime",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "registrationEndTime",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getElectionUsingPosition",
        "inputs": [
            {
                "name": "position",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "tuple",
                "internalType": "struct Election.Position",
                "components": [
                    {
                        "name": "winnerId",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "candidates",
                        "type": "tuple[]",
                        "internalType": "struct Election.Candidate[]",
                        "components": [
                            {
                                "name": "id",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "voteCountMen",
                                "type": "uint256",
                                "internalType": "uint256"
                            },
                            {
                                "name": "voteCountWomen",
                                "type": "uint256",
                                "internalType": "uint256"
                            }
                        ]
                    },
                    {
                        "name": "isElectionOver",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "electionDate",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "registrationStartTime",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "registrationEndTime",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getLiveElections",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "tuple[]",
                "internalType": "struct Election.PositionInfo[]",
                "components": [
                    {
                        "name": "positionId",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "winnerId",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "isElectionOver",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "electionDate",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "registrationStartTime",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "registrationEndTime",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getNow",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getOwner",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "address",
                "internalType": "address"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getRegCandidateElection",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "tuple[]",
                "internalType": "struct Election.PositionInfo[]",
                "components": [
                    {
                        "name": "positionId",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "winnerId",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "isElectionOver",
                        "type": "bool",
                        "internalType": "bool"
                    },
                    {
                        "name": "electionDate",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "registrationStartTime",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "registrationEndTime",
                        "type": "uint256",
                        "internalType": "uint256"
                    }
                ]
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "updateElectionDate",
        "inputs": [
            {
                "name": "position",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "newDate",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "updatePositionName",
        "inputs": [
            {
                "name": "oldPosition",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "newPosition",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "updateRegistrationDate",
        "inputs": [
            {
                "name": "position",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "newStartDate",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "newEndDate",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "vote",
        "inputs": [
            {
                "name": "position",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "candidateId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "gender",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "event",
        "name": "AddElection",
        "inputs": [
            {
                "name": "position",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "CandidateAdded",
        "inputs": [
            {
                "name": "candidateId",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "position",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "CandidateDeleted",
        "inputs": [
            {
                "name": "candidateId",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "position",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "ComplaintAdded",
        "inputs": [
            {
                "name": "timestamp",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "cid",
                "type": "string",
                "indexed": false,
                "internalType": "string"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "ElectionDateUpdated",
        "inputs": [
            {
                "name": "position",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "oldDate",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "newDate",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "ElectionEnded",
        "inputs": [
            {
                "name": "position",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "winnerId",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "ElectionPositionUpdated",
        "inputs": [
            {
                "name": "oldPosition",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "newPosition",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "event",
        "name": "ElectionRegDateUpdate",
        "inputs": [
            {
                "name": "position",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "newStartDate",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            },
            {
                "name": "newEndDate",
                "type": "uint256",
                "indexed": false,
                "internalType": "uint256"
            }
        ],
        "anonymous": false
    },
    {
        "type": "error",
        "name": "Election__CnadidateNotPresent",
        "inputs": []
    },
    {
        "type": "error",
        "name": "Election__ElectionAlreadyEnded",
        "inputs": []
    },
    {
        "type": "error",
        "name": "Election__InvalidRegistrationDate",
        "inputs": []
    },
    {
        "type": "error",
        "name": "Election__NotOwner",
        "inputs": []
    },
    {
        "type": "error",
        "name": "Election__RegistrationClosed",
        "inputs": []
    },
    {
        "type": "error",
        "name": "Election__VotingOverOrNotStated",
        "inputs": []
    },
    {
        "type": "error",
        "name": "Election__VotingStarted",
        "inputs": []
    }
];