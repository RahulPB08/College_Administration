import React, { useState } from "react";
import axios from "axios";
import { addRemark } from "../../contract/RemarkContractInteract";
import { motion } from "framer-motion";

const PINATA_JWT =   "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiI2M2ZmZDg5My1lNDM4LTRkZGMtYTExNS1lNjZhYmFmNzkwYjYiLCJlbWFpbCI6InIucC5iaG9zbGUwOEBnbWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwicGluX3BvbGljeSI6eyJyZWdpb25zIjpbeyJkZXNpcmVkUmVwbGljYXRpb25Db3VudCI6MSwiaWQiOiJGUkExIn0seyJkZXNpcmVkUmVwbGljYXRpb25Db3VudCI6MSwiaWQiOiJOWUMxIn1dLCJ2ZXJzaW9uIjoxfSwibWZhX2VuYWJsZWQiOmZhbHNlLCJzdGF0dXMiOiJBQ1RJVkUifSwiYXV0aGVudGljYXRpb25UeXBlIjoic2NvcGVkS2V5Iiwic2NvcGVkS2V5S2V5IjoiYjZmZjA3NjA0ODQ0OGM0OWJkNWMiLCJzY29wZWRLZXlTZWNyZXQiOiJiNTc2ZTc0YTcyNzJhYzg5YjkxOTRiNjQxYWQ4NjNlMmNiOTU4YTMxN2YwYmM5YmE0OTdkMDVjYWEzZWU0MTQyIiwiZXhwIjoxNzc2MDcwMjk2fQ.S5TM5Q9XqLGKVnzMFg7DXx4kRnV-mzqaIeXPIAIl5aE";
const PINATA_API_URL = "https://api.pinata.cloud/pinning/pinFileToIPFS";
const PINATA_TEXT_URL = "https://api.pinata.cloud/pinning/pinJSONToIPFS";

const RemarkForm = ({ onSubmitSuccess }) => {
  const [formData, setFormData] = useState({
    studentEmail: "",
    subject: "",
    description: "",
    proof: null,
  });

  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "proof" ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      // Upload proof file to Pinata
      const proofFormData = new FormData();
      proofFormData.append("file", formData.proof);

      const proofResponse = await axios.post(PINATA_API_URL, proofFormData, {
        headers: {
          Authorization: PINATA_JWT,
          "Content-Type": "multipart/form-data",
        },
      });

      const proofCid = proofResponse.data.IpfsHash;

      // Upload description as JSON to Pinata
      const descriptionJson = { description: formData.description };
      const descriptionResponse = await axios.post(PINATA_TEXT_URL, descriptionJson, {
        headers: {
          Authorization: PINATA_JWT,
          "Content-Type": "application/json",
        },
      });

      const descriptionCid = descriptionResponse.data.IpfsHash;
      const tx = await addRemark(formData.studentEmail, proofCid, descriptionCid);
      console.log(tx)

      if (tx) {
        setSuccessMessage("Remark submitted successfully!");
        setFormData({ studentEmail: "", subject: "", description: "", proof: null });
        if (onSubmitSuccess) onSubmitSuccess();
      } else {
        throw new Error("Transaction failed");
      }
    } catch (error) {
      setErrorMessage("Failed to submit remark. Please try again.");
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      className="max-w-xl mx-auto p-6 mt-20 bg-white shadow-xl rounded-2xl"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
        Submit Cheating Remark
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          name="studentEmail"
          placeholder="Student Email"
          value={formData.studentEmail}
          onChange={handleChange}
          required
          className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={formData.subject}
          onChange={handleChange}
          required
          className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
          rows={4}
          className="w-full border rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <input
          type="file"
          name="proof"
          accept="image/*"
          onChange={handleChange}
          required
          className="w-full border px-4 py-2 rounded-xl file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />
        <motion.button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-xl w-full flex items-center justify-center"
          disabled={loading}
          whileTap={{ scale: 0.95 }}
        >
          {loading ? (
            <svg
              className="animate-spin h-5 w-5 mr-3 border-t-2 border-white rounded-full"
              viewBox="0 0 24 24"
            ></svg>
          ) : (
            "Submit Remark"
          )}
        </motion.button>
      </form>

      {successMessage && (
        <motion.div
          className="mt-4 p-3 text-green-700 bg-green-100 border border-green-300 rounded-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {successMessage}
        </motion.div>
      )}

      {errorMessage && (
        <motion.div
          className="mt-4 p-3 text-red-700 bg-red-100 border border-red-300 rounded-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {errorMessage}
        </motion.div>
      )}
    </motion.div>
  );
};

export default RemarkForm;