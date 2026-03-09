import { ethers } from 'ethers'
import { abi, contractAddress } from "./Contract.js"

const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
const wallet = new ethers.Wallet("0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80", provider);

// Set up contract
const contract = new ethers.Contract(contractAddress, abi, wallet);

export function hasDatePassed(dateStr) {
    const givenDate = new Date(dateStr);
    const today = new Date();
    // Remove time part
    givenDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    return givenDate < today;
  }
  

export function convertToTimestampFromDateTime(dateStr, timeStr) {
    if (!dateStr || !timeStr) return 0;

    // Combine date and time into one string
    const fullDateTime = `${dateStr}T${timeStr}:00Z`; // or just `${dateStr} ${timeStr}` depending on your timezone handling

    const date = new Date(fullDateTime);
    if (isNaN(date.getTime())) {
        console.error("Invalid date format:", fullDateTime);
        return 0;
    }

    return Math.floor(date.getTime() / 1000); // Convert milliseconds to seconds
}
export function convertToDateTimeFromTimestamp(timestamp) {
    // if (!timestamp) return { date: '', time: '' };
    console.log(timestamp)

    // Convert seconds to milliseconds
    const date = new Date(timestamp * 1000);

    // Get date in YYYY-MM-DD format

    const dateStr = date.toISOString().split('T')[0];

    // Get time in HH:MM format
    // const timeStr = date.toISOString().split('T')[1].substring(0, 5);

    return dateStr;
}


export function stringToUint256(str) {
    const bytes = ethers.toUtf8Bytes(str);
    const hex = ethers.hexlify(bytes);
    const uint256 = BigInt(hex);
    return uint256;
}
export function uint256ToString(uint256) {
    try {
        const bigIntValue = typeof uint256 === 'bigint' ? uint256 : BigInt(uint256);
        const hex = bigIntValue.toString(16);
        const paddedHex = hex.length % 2 === 0 ? hex : '0' + hex;
        const bytes = ethers.getBytes("0x" + paddedHex);
        return ethers.toUtf8String(bytes).replace(/\0/g, '');
    } catch (e) {
        console.error("Error decoding uint256 to string:", e);
        return "";
    }
}



export async function createElection(electionName, electionDate, startDate, endDate) {
    try {
        if (!electionName || !electionDate || !startDate || !endDate) {
            throw new Error("All fields are required.");

        }
        const id = stringToUint256(electionName);
        console.log(
            id,
            convertToTimestampFromDateTime(electionDate, "00:00"),
            convertToTimestampFromDateTime(startDate, "00:00"),
            convertToTimestampFromDateTime(endDate, "00:00")
        )
        const tx = await contract.createElection(
            id,
            convertToTimestampFromDateTime(electionDate, "00:00"),
            convertToTimestampFromDateTime(startDate, "00:00"),
            convertToTimestampFromDateTime(endDate, "00:00")
        );
        //  console.log("Transaction sent:", tx.hash);
        await tx.wait();
        console.log("Transaction confirmed.");
        const res = await getElection(id);
        console.log(res.toString());
        const result = await getElectionPositionNamesUntilError();
        return result;

    } catch (error) {
        console.error("Error creating election:", error);
    }
}

export async function getElectionPositionNamesUntilError() {
    let index = 0;
    let array = [];
    while (true) {
        try {
            const name = await contract.getElectionPositionName(index);
            array.push(name.toString())
            console.log(`Position ${index}:`, name.toString());
            index++;
        } catch (err) {
            console.log(`No more positions found at index ${index}. Stopping.`);
            break;
        }
    }
    return array;
}

export async function getElection(electionName) {
    const result = await contract.getElectionUsingPosition(electionName);
    console.log(result);
    return result;
}

export async function updateElectionDate(electionName, newDate) {
    // console.log(electionName,newDate)
    try {

        const tx = await contract.updateElectionDate(stringToUint256(electionName), convertToTimestampFromDateTime(newDate, "00:00"));
        // console.log(tx);
    } catch (error) {
        console.log(error);
    }

}

export async function updatePositionName(oldPosition, newPosition) {
    try {
        const tx = await contract.updatePositionName(stringToUint256(oldPosition), stringToUint256(newPosition));
        // console.log(tx);
    } catch (error) {
        console.log(error);
    }
}

export async function updateRegistrationDate(electionName, newStartDate, newEndDate) {
    console.log(electionName, newStartDate, newEndDate)
    try {
        const tx = await contract.updateRegistrationDate(stringToUint256(electionName), convertToTimestampFromDateTime(newStartDate, "00:00"), convertToTimestampFromDateTime(newEndDate, "00:00"));
        // console.log(tx);
    } catch (error) {
        console.log(error);
    }
}

export async function getLiveElections() {
    try {
        const tx = await contract.getLiveElections();
        return tx;
    } catch (error) {
        console.log(error);
    }

}


export async function getRegCandidateElection() {
    try {
        const tx = await contract.getRegCandidateElection();
        const election = await Promise.resolve(tx);
        console.log(election);
        return election;

    } catch (error) {
        console.log(error);

    }
}
export async function addCandidate(electionName, id) {
    console.log(electionName, id)
    try {
        const tx = await contract.addCandidate(electionName, stringToUint256(id)); // call contract method
        await tx.wait(); // optional, if you want to wait for confirmation
        return tx;
    } catch (error) {
        console.error("Error in addCandidate:", error);
    }
}
export async function deleteCandidate(electionName, id) {
    console.log(electionName, id)
    try {
        const tx = await contract.deleteCandidate(stringToUint256(electionName), stringToUint256(id)); // call contract method
        await tx.wait(); // optional, if you want to wait for confirmation
        return tx;
    } catch (error) {
        console.error("Error in deleteCandidate:", error);
    }
}
export async function getCandidate(electionName) {
    try {
        const tx = await contract.getCandidates(stringToUint256(electionName)); // call contract method
        return tx;
    } catch (error) {
        console.error("Error in getCandidate:", error);
    }
}

export async function vote(position,candidateId,gender) {
    try {
        const tx=await contract.vote(stringToUint256(position),stringToUint256(candidateId),gender); // call contract method
        console.log(tx)
    } catch (error) {
        console.error("Error in vote:", error);
        
    }
   
}

export async function getElectionResult(position) {
    try {
        const tx=await contract.getElectionResult(position);
        console.log(tx)
        return tx;
    } catch (error) {
        console.log(error);
    }
}

export async function endElection(position) {
    try {
        const tx=await contract.endElection(position);
        await tx.wait();  
        console.log(tx)
    } catch (error) {
        console.log(error);
    }
}

export async function addComplaintCid(cid) {
    try {
        const tx=await contract.addComplaintCid(cid);
        await tx.wait();  
        console.log(tx)
        return tx;
    } catch (error) {
        console.log(error);
    }
    
}

export async function getComplaints() {
    try {
        const tx=await contract.getComplaints();
        console.log(tx)
        return tx;
    } catch (error) {
        console.log(error);
    }
}

