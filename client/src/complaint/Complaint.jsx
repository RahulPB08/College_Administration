// src/components/Complaint.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { addComplaintCid } from "../contract/ContractInteract";

const PINATA_JWT =
  "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiI2M2ZmZDg5My1lNDM4LTRkZGMtYTExNS1lNjZhYmFmNzkwYjYiLCJlbWFpbCI6InIucC5iaG9zbGUwOEBnbWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwicGluX3BvbGljeSI6eyJyZWdpb25zIjpbeyJkZXNpcmVkUmVwbGljYXRpb25Db3VudCI6MSwiaWQiOiJGUkExIn0seyJkZXNpcmVkUmVwbGljYXRpb25Db3VudCI6MSwiaWQiOiJOWUMxIn1dLCJ2ZXJzaW9uIjoxfSwibWZhX2VuYWJsZWQiOmZhbHNlLCJzdGF0dXMiOiJBQ1RJVkUifSwiYXV0aGVudGljYXRpb25UeXBlIjoic2NvcGVkS2V5Iiwic2NvcGVkS2V5S2V5IjoiYjZmZjA3NjA0ODQ0OGM0OWJkNWMiLCJzY29wZWRLZXlTZWNyZXQiOiJiNTc2ZTc0YTcyNzJhYzg5YjkxOTRiNjQxYWQ4NjNlMmNiOTU4YTMxN2YwYmM5YmE0OTdkMDVjYWEzZWU0MTQyIiwiZXhwIjoxNzc2MDcwMjk2fQ.S5TM5Q9XqLGKVnzMFg7DXx4kRnV-mzqaIeXPIAIl5aE"; // Keep your actual JWT

const Complaint = () => {
  const [subject, setSubject] = useState("");
  const [description, setDescription] = useState("");
  const [savedCid, setSavedCid] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async () => {
    if (!subject || !description) return alert("Please fill in both fields.");

    const complaintData = {
      pinataMetadata: { name: "complaint" },
      pinataContent: { subject, description },
    };

    try {
      setLoading(true);
      setSuccessMessage("");

      const res = await axios.post(
        "https://api.pinata.cloud/pinning/pinJSONToIPFS",
        complaintData,
        {
          headers: {
            Authorization: PINATA_JWT,
            "Content-Type": "application/json",
          },
        }
      );

      const cid = res.data.IpfsHash;
      const tx = await addComplaintCid(cid);
      if (!tx) throw new Error("Transaction failed on the blockchain.");
      setSavedCid(cid);

      setSuccessMessage("✅ Complaint successfully submitted to IPFS!");
      setTimeout(() => {
        navigate(-1); // Go back after 3 seconds
      }, 3000);
    } catch (err) {
      console.error("❌ Pinata upload error:", err);
      alert("Failed to save complaint to IPFS.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white p-6 pt-20 rounded-2xl shadow-md relative">
      <h2 className="text-2xl font-bold mb-4 text-center text-blue-800">
        Submit Complaint
      </h2>

      <input
        type="text"
        placeholder="Complaint Subject"
        className="w-full p-2 mb-3 border rounded-lg focus:outline-blue-400"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        disabled={loading}
      />
      <textarea
        placeholder="Complaint Description"
        className="w-full p-2 mb-4 border rounded-lg focus:outline-blue-400"
        rows={4}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        disabled={loading}
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-60"
      >
        {loading ? "Submitting..." : "Submit to IPFS"}
      </button>

      {loading && (
        <div className="mt-4 text-center text-blue-500 flex justify-center items-center gap-2">
          <svg
            className="animate-spin h-5 w-5 text-blue-600"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            ></path>
          </svg>
          Uploading complaint to IPFS...
        </div>
      )}

      {successMessage && (
        <div className="mt-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded text-sm text-center">
          {successMessage}
          <div className="text-xs mt-1 text-green-500">Redirecting...</div>
        </div>
      )}

      {savedCid && (
        <div className="mt-4">
          <p className="text-sm text-gray-600">Saved CID:</p>
          <code className="text-xs break-all bg-gray-100 p-2 block rounded">
            {savedCid}
          </code>
        </div>
      )}
    </div>
  );
};

export default Complaint;
