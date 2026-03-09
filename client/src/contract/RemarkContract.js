export const remarkcontractAddress = "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0";
export const remarkAbi = [
    {
        "type": "function",
        "name": "addRemark",
        "inputs": [
            {
                "name": "_studentEmail",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "_proof",
                "type": "string",
                "internalType": "string"
            },
            {
                "name": "_description",
                "type": "string",
                "internalType": "string"
            }
        ],
        "outputs": [],
        "stateMutability": "nonpayable"
    },
    {
        "type": "function",
        "name": "getAllRemarks",
        "inputs": [],
        "outputs": [
            {
                "name": "",
                "type": "tuple[]",
                "internalType": "struct Remark.RemarkData[]",
                "components": [
                    {
                        "name": "studentEmail",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "proof",
                        "type": "string",
                        "internalType": "string"
                    },
                    {
                        "name": "description",
                        "type": "string",
                        "internalType": "string"
                    }
                ]
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "getRemarkOfStudent",
        "inputs": [
            {
                "name": "_studentEmail",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "",
                "type": "tuple[]",
                "internalType": "struct Remark.RemarkData[]",
                "components": [
                    {
                        "name": "studentEmail",
                        "type": "uint256",
                        "internalType": "uint256"
                    },
                    {
                        "name": "proof",
                        "type": "string",
                        "internalType": "string"
                    },
                    {
                        "name": "description",
                        "type": "string",
                        "internalType": "string"
                    }
                ]
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "function",
        "name": "remarks",
        "inputs": [
            {
                "name": "",
                "type": "uint256",
                "internalType": "uint256"
            }
        ],
        "outputs": [
            {
                "name": "studentEmail",
                "type": "uint256",
                "internalType": "uint256"
            },
            {
                "name": "proof",
                "type": "string",
                "internalType": "string"
            },
            {
                "name": "description",
                "type": "string",
                "internalType": "string"
            }
        ],
        "stateMutability": "view"
    },
    {
        "type": "event",
        "name": "RemarkAdded",
        "inputs": [
            {
                "name": "studentEmail",
                "type": "uint256",
                "indexed": true,
                "internalType": "uint256"
            },
            {
                "name": "proof",
                "type": "string",
                "indexed": false,
                "internalType": "string"
            },
            {
                "name": "description",
                "type": "string",
                "indexed": false,
                "internalType": "string"
            }
        ],
        "anonymous": false
    }
];