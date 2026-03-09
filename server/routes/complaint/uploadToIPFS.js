import { create } from 'ipfs-http-client';
import fs from 'fs';

// Connect to your local IPFS node
const ipfs = create({ url: 'http://127.0.0.1:5001/api/v0' });

// Function to upload file to IPFS and get CID
export async function uploadToIPFS(filePath) {
  const file = fs.readFileSync(filePath);  // Read the file content
  const { cid } = await ipfs.add(file);   // Upload to IPFS
  console.log(`File uploaded. CID: ${cid.toString()}`);
  return cid.toString(); // Return the CID
}


