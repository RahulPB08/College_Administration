import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdministrativeRequestStudent = () => {
  const [requests, setRequests] = useState([]);
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const email = localStorage.getItem("email");

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const res = await axios.get('/api/getRequest',{
            params: {
                studentEmail: email
              }
        });
        setRequests(res.data.data);
        console.log(res.data.data);
      } catch (err) {
        console.error('Error fetching requests:', err);
      }
    };

    fetchRequests();
  }, []);

  const handleInputChange = (e, requestId) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [requestId]: {
        ...prev[requestId],
        [name]: value,
      },
    }));
  };

  const handleFileChange = (e, requestId) => {
    const file = e.target.files[0];
    setFormData(prev => ({
      ...prev,
      [requestId]: {
        ...prev[requestId],
        file,
      },
    }));
  };

  const handleSubmit = async (e, request) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

    const data = new FormData();
    data.append('requestId', request._id);
    data.append('studentEmail', formData[request._id]?.studentEmail || '');
    data.append('requirementsType', request.requirementsType);

    if (request.requirementsType === 'file') {
      if (!formData[request._id]?.file) {
        setLoading(false);
        return setError('File is required');
      }
      data.append('file', formData[request._id].file);
    } else {
      const submissionDetails = formData[request._id]?.submissionDetails;
      if (!submissionDetails || submissionDetails.trim() === '') {
        setLoading(false);
        return setError('Text submission is required');
      }
      data.append('submissionDetails', submissionDetails);
    }

    try {
      const res = await axios.post('/api/submitStudentResponse', data);
      setMessage(res.data.message);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.error || 'Submission failed');
    }
  };

  return (
    <div className="p-8 pt-32 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Open Administrative Requests</h2>

      {requests.length === 0 ? (
        <p className="text-gray-600">No open requests available.</p>
      ) : (
        requests.map((request) => (
          <div
            key={request._id}
            className="bg-white shadow-md rounded-lg p-6 mb-8 border border-gray-200"
          >
            <h3 className="text-xl font-semibold text-indigo-600">{request.title}</h3>
            <p className="text-sm text-gray-500"><strong>Due Date:</strong> {request.dueDate}</p>
            <p className="mt-2 text-gray-700"><strong>Requirement:</strong></p>
            {request.requirementsType === 'file' ? (
            <p className="text-gray-700">{request.requirements}</p>
            ) : (
              <p className="text-gray-700">{request.requirements}</p>
            )}

            <form onSubmit={(e) => handleSubmit(e, request)} className="mt-4 space-y-4">
              <div>
                <label className="block font-medium text-gray-700">Student Email:</label>
                <input
                  type="email"
                  name="studentEmail"
                  required
                  className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-indigo-300"
                  onChange={(e) => handleInputChange(e, request._id)}
                />
              </div>

              {request.requirementsType === 'file' ? (
                <div>
                  <label className="block font-medium text-gray-700">Upload File:</label>
                  <input
                    type="file"
                    name="file"
                    accept=".jpg,.jpeg,.png,.pdf,.docx"
                    required
                    className="block w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                    onChange={(e) => handleFileChange(e, request._id)}
                  />
                </div>
              ) : (
                <div>
                  <label className="block font-medium text-gray-700">Enter Response:</label>
                  <textarea
                    name="submissionDetails"
                    required
                    className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-indigo-300"
                    onChange={(e) => handleInputChange(e, request._id)}
                  />
                </div>
              )}

              <button
                type="submit"
                className="bg-indigo-600 text-white px-5 py-2 rounded-md hover:bg-indigo-700 transition"
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center">
                    <svg
                      className="animate-spin h-5 w-5 mr-2 text-white"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                        fill="none"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v8z"
                      />
                    </svg>
                    Submitting...
                  </span>
                ) : (
                  'Submit'
                )}
              </button>
            </form>
          </div>
        ))
      )}

      {message && (
        <p className="text-green-600 font-medium text-center mt-4">{message}</p>
      )}
      {error && (
        <p className="text-red-600 font-medium text-center mt-4">{error}</p>
      )}
    </div>
  );
};

export default AdministrativeRequestStudent;
