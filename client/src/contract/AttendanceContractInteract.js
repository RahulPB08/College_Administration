import { ethers } from 'ethers'
import { abi, contractAddress } from "./AttendanceContract.js"
import {stringToUint256} from './ContractInteract.js'

const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
const wallet = new ethers.Wallet("0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80", provider);

// Set up contract
const contract = new ethers.Contract(contractAddress, abi, wallet);

export async function markAttendance(studentId, subjectId,isPresent ) {
    console.log(studentId, subjectId, isPresent)
    try {
        const tx = await contract.markAttendance(stringToUint256(studentId), stringToUint256(subjectId),isPresent);
        await tx.wait();
        console.log(tx);
        return tx;
    } catch (error) {
        console.error("Error marking attendance:", error);
    }
}

export async function getAttendance(studentId, subjectId) {
    console.log(studentId, subjectId)
    try {
        const [totalDays, presentDays] = await contract.getAttendance(stringToUint256(studentId), subjectId);
        console.log("Attendance retrieved successfully!");
        return { totalDays, presentDays };
    } catch (error) {
        console.error("Error retrieving attendance:", error);
    }
}

export async function getStudentSubjects(studentId) {
    try {
        const subjects = await contract.getStudentSubjects(stringToUint256(studentId));
        console.log("Subjects retrieved successfully!");
        console.log(subjects)
        return subjects;
    } catch (error) {
        console.error("Error retrieving subjects:", error);
    }
}

export async function endSemester() {
    try {
        const tx = await contract.endSemester();
        await tx.wait();
        console.log("Semester ended successfully!");
        return tx;
    } catch (error) {
        console.error("Error ending semester:", error);
    }
}


