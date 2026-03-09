export const contractAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa"; //
export const abi= [
    {
        "type": "function",
        "name": "endSemester",
        "inputs": [],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "getAttendance",
        "inputs": [
            {
                "name": "studentId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "subjectId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "totalDays",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "presentDays",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getStudentSubjects",
        "inputs": [
            {
                "name": "studentId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "uint256[]",
                "internalType": "uint256[]"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getStudnetId",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "uint256[]",
                "internalType": "uint256[]"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "isStudentPresent",
        "inputs": [
            {
                "name": "studentId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "isSubjectAlreadyAdded",
        "inputs": [
            {
                "name": "studentId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "subjectId",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "markAttendance",
        "inputs": [
            {
                "name": "studentId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "subjectId",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "isPresent",
                "type": "bool",
                "internalType": "bool"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "event",
        "name": "AttendanceMarked",
        "inputs": [
            {
                "name": "studentId",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "subjectId",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "isPresent",
                "type": "bool",
                "indexed": false,
                "internalType": "bool"
            }
        ],
        "anonymous": false
    }
];