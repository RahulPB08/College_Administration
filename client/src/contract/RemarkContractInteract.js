import {stringToUint256} from './ContractInteract.js'
import { ethers } from 'ethers'
import { remarkcontractAddress,remarkAbi } from './RemarkContract.js'

const provider = new ethers.JsonRpcProvider("http://127.0.0.1:8545");
const wallet = new ethers.Wallet("0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80", provider);

// Set up contract
const contract = new ethers.Contract(remarkcontractAddress, remarkAbi, wallet);

export async function addRemark(studentEmail, proof, description) {
    try {
        const tx = await contract.addRemark(stringToUint256(studentEmail), proof, description);
        await tx.wait();
        console.log("Remark added successfully!");
        return tx;
    } catch (error) {
        console.error("Error adding remark:", error);
    }
}

export async function getAllRemarks() {
    try {
        const remarks = await contract.getAllRemarks();
        console.log("All remarks retrieved successfully!");
        return remarks;
    } catch (error) {
        console.error("Error retrieving all remarks:", error);
    }
}

export async function getRemarkOfStudent(studentEmail) {
    try {
        const remark=await contract.getRemarkOfStudent(stringToUint256(studentEmail));
        console.log(remark)
        return remark;
        
    } catch (error) {
        console.log(error)
    }
    
}