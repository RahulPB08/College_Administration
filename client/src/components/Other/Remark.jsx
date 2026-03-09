import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { getAllRemarks } from '../../contract/RemarkContractInteract';
import { motion } from 'framer-motion';
import { uint256ToString } from '../../contract/ContractInteract';

const PINATA_GATEWAY_URL = 'https://gateway.pinata.cloud/ipfs/';

const Remark = () => {
  const [remarks, setRemarks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRemarks = async () => {
      try {
        const contractRemarks = await getAllRemarks();
        
        // Process each remark to fetch proof and description from IPFS
        const processedRemarks = await Promise.all(
          contractRemarks.map(async (remark, index) => {
            try {
              // Fetch proof (image) from IPFS
              const proofUrl = `${PINATA_GATEWAY_URL}${remark.proof}`;
              
              // Fetch description from IPFS
              const descriptionResponse = await axios.get(`${PINATA_GATEWAY_URL}${remark.description}`);
              const description = descriptionResponse.data.description;

              return {
                _id: index, // Using index as a temporary ID since contract might not provide one
                studentEmail: uint256ToString(remark.studentEmail),
                proof: proofUrl,
                description,
                createdAt: new Date().toISOString(), // Note: You might want to store timestamp in contract
              };
            } catch (error) {
              console.error(`Error processing remark ${index}:`, error);
              return null;
            }
          })
        );

        // Filter out any failed remark processing
        setRemarks(processedRemarks.filter(remark => remark !== null));
      } catch (error) {
        console.error('Error fetching remarks:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRemarks();
  }, []);

  return (
    <div className="max-w-5xl mx-auto mt-20 px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Cheating Remarks</h1>

      {loading ? (
        <div className="text-center">
          <div className="animate-spin h-8 w-8 mx-auto border-t-4 border-blue-500 border-solid rounded-full"></div>
          <p className="mt-2 text-gray-500">Loading remarks...</p>
        </div>
      ) : remarks.length === 0 ? (
        <p className="text-center text-gray-500">No remarks found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {remarks.map((remark) => (
            <motion.div
              key={remark._id}
              className="bg-white rounded-lg shadow p-4 border border-gray-200"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={remark.proof}
                alt="Proof"
                className="w-full h-64 object-cover rounded mb-4"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/150?text=Image+Not+Found';
                }}
              />
              <p><span className="font-semibold">Student Email:</span> {remark.studentEmail}</p>
              <p><span className="font-semibold">Description:</span> {remark.description}</p>
              <p className="text-sm text-gray-500 mt-2">
                Reported on: {new Date(remark.createdAt).toLocaleString()}
              </p>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Remark;