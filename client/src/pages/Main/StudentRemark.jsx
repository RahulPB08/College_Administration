import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { getRemarkOfStudent } from '../../contract/RemarkContractInteract';
import { uint256ToString } from '../../contract/ContractInteract';

const PINATA_GATEWAY_URL = 'https://gateway.pinata.cloud/ipfs/';

const StudentRemark = () => {
  const [remarks, setRemarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const email = localStorage.getItem('email');

  useEffect(() => {
    const fetchRemarks = async () => {
      if (!email) {
        setError('No email found in local storage.');
        setLoading(false);
        return;
      }

      try {
        // Fetch remarks from contract
        const contractRemark = await getRemarkOfStudent(email);

        // Check if contractRemark exists and is an array
        if (!contractRemark || !Array.isArray(contractRemark) || contractRemark.length === 0) {
          setError('No remarks found for this student.');
          setLoading(false);
          return;
        }

        // Process each remark in contractRemark
        const processedRemarks = await Promise.all(
          contractRemark.map(async (data, index) => {
            // Ensure the data has the expected structure
            if (!data || data.length < 3) {
              console.warn(`Invalid remark data at index ${index}:`, data);
              return null;
            }

            try {
              const studentEmail = uint256ToString(data[0]);
              const proofCid = data[1];
              const descriptionCid = data[2];

              // Fetch proof (image) from IPFS
              const proofUrl = `${PINATA_GATEWAY_URL}${proofCid}`;

              // Fetch description from IPFS
              const descriptionResponse = await axios.get(`${PINATA_GATEWAY_URL}${descriptionCid}`);
              const description = descriptionResponse.data.description;

              return {
                id: index, // Temporary ID for React key
                studentEmail,
                proof: proofUrl,
                description,
              };
            } catch (err) {
              console.error(`Error processing remark ${index}:`, err);
              return null;
            }
          })
        );

        // Filter out any failed remark processing
        const validRemarks = processedRemarks.filter((remark) => remark !== null);
        if (validRemarks.length === 0) {
          setError('No valid remarks found.');
        } else {
          setRemarks(validRemarks);
        }
      } catch (err) {
        console.error('Error fetching remarks:', err);
        setError('Failed to load remarks. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchRemarks();
  }, [email]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Student Remarks
        </h1>

        {loading ? (
          <div className="text-center">
            <div className="animate-spin h-8 w-8 mx-auto border-t-4 border-blue-500 border-solid rounded-full"></div>
            <p className="mt-2 text-gray-500">Loading remarks...</p>
          </div>
        ) : error ? (
          <div className="text-center p-4 bg-red-100 border border-red-300 rounded-xl text-red-700">
            {error}
          </div>
        ) : remarks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {remarks.map((remark) => (
              <div
                key={remark.id}
                className="space-y-4 border border-gray-200 rounded-xl p-4 bg-gray-50"
              >
                <div>
                  <img
                    src={remark.proof}
                    alt="Proof"
                    className="w-full h-64 object-cover rounded-xl mb-4"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/150?text=Image+Not+Found';
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <p>
                    <span className="font-semibold text-gray-700">Student Email:</span>{' '}
                    {remark.studentEmail}
                  </p>
                  <p>
                    <span className="font-semibold text-gray-700">Description:</span>{' '}
                    {remark.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">No remarks found.</p>
        )}
      </div>
    </div>
  );
};

export default StudentRemark;