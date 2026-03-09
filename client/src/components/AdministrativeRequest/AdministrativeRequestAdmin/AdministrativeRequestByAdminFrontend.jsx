import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdministrativeRequestByAdminFrontend = () => {
  const [formData, setFormData] = useState({
    title: '',
    requirements: '',
    requirementsType: '',
    dueDate: ''
  });

  const [requests, setRequests] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const response = await axios.get('/api/getDocument');
      setRequests(response.data.data);
    } catch (err) {
      console.error("Error fetching data", err);
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const response = await axios.post('/api/putrequiremnet', formData);
      setMessage(response.data.message);
      setFormData({ title: '', requirements: '', requirementsType: '', dueDate: '' });
      fetchRequests();
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 mt-23 bg-gray-50">
      <h2 className="text-3xl font-bold mb-6 text-indigo-800 border-b-2 border-indigo-200 pb-2">Submit Administrative Request</h2>
      
      <form onSubmit={handleSubmit} className="space-y-5 bg-white shadow-lg rounded-lg p-6 transition-all duration-300 hover:shadow-xl">
        <div className="transition-all duration-300 hover:translate-x-1">
          <label className="block font-medium text-gray-700 mb-1">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300"
            placeholder="Enter request title"
          />
        </div>

        <div className="transition-all duration-300 hover:translate-x-1">
          <label className="block font-medium text-gray-700 mb-1">Requirements</label>
          <textarea
            name="requirements"
            value={formData.requirements}
            onChange={handleChange}
            required
            rows="4"
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300"
            placeholder="Describe the requirements"
          />
        </div>

        <div className="transition-all duration-300 hover:translate-x-1">
          <label className="block font-medium text-gray-700 mb-1">Requirement Type</label>
          <select
            name="requirementsType"
            value={formData.requirementsType}
            onChange={handleChange}
            required
            className="w-full p-3 border border-gray-300 rounded-md bg-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300"
          >
            <option value="">Select Type</option>
            <option value="String">Text</option>
            <option value="file">File</option>
          </select>
        </div>

        <div className="transition-all duration-300 hover:translate-x-1">
          <label className="block font-medium text-gray-700 mb-1">Due Date</label>
          <input
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-300"
          />
        </div>

        <button 
          type="submit" 
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-4 rounded-md transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50"
        >
          Submit Request
        </button>
      </form>

      {message && (
        <div className="mt-4 p-3 bg-green-100 border-l-4 border-green-500 text-green-700 rounded animate-pulse">
          {message}
        </div>
      )}
      
      {error && (
        <div className="mt-4 p-3 bg-red-100 border-l-4 border-red-500 text-red-700 rounded animate-pulse">
          {error}
        </div>
      )}

      <hr className="my-10 border-t-2 border-gray-200" />
      
      <h3 className="text-2xl font-bold mb-6 text-indigo-800 border-b-2 border-indigo-200 pb-2">All Administrative Requests</h3>

      {requests.length === 0 ? (
        <p className="text-gray-600 italic p-4 bg-gray-100 rounded">No requests available.</p>
      ) : (
        <div className="space-y-6">
          {requests.map((req) => (
            <div 
              key={req._id} 
              className="bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-lg shadow-md transition-all duration-300 hover:shadow-xl hover:translate-y-1 border-l-4 border-indigo-500"
            >
              <h4 className="text-xl font-bold text-indigo-800 mb-3">{req.title}</h4>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <p className="flex items-center text-gray-700">
                  <span className="font-semibold mr-2">Type:</span> 
                  <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full text-sm">
                    {req.requirementsType}
                  </span>
                </p>
                
                <p className="flex items-center text-gray-700">
                  <span className="font-semibold mr-2">Due Date:</span> 
                  <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-sm">
                    {req.dueDate || "N/A"}
                  </span>
                </p>
              </div>
              
              <div className="mt-3 p-4 bg-white rounded-md shadow-sm transition-all duration-300 hover:shadow-md">
                <strong className="text-indigo-700">Requirements:</strong>
                <p className="mt-1 text-gray-700 whitespace-pre-line">{req.requirements}</p>
              </div>

              {req.submissions?.length > 0 && (
                <div className="mt-6 p-4 bg-white rounded-md shadow-sm">
                  <h5 className="font-bold text-indigo-700 mb-3">Submissions:</h5>
                  <ul className="space-y-4">
                    {req.submissions.map((submission, idx) => (
                      <li key={idx} className="p-3 bg-gray-50 rounded border-l-2 border-indigo-300 transition-all duration-300 hover:border-l-4">
                        <p className="text-gray-700">
                          <span className="font-semibold">Email:</span> {submission.studentEmail}
                        </p>
                        {req.requirementsType === 'file' ? (
                          <a
                            href={submission.submissionDetails}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center mt-3 px-4 py-2 bg-indigo-600 text-white font-medium rounded-md shadow-sm transition-all duration-300 hover:bg-indigo-700 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transform hover:translate-y-px hover:scale-105"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            View Submission
                          </a>
                        ) : (
                          <div className="mt-2">
                            <p className="font-semibold text-gray-700">Response:</p>
                            <p className="text-gray-600 bg-white p-2 rounded mt-1">{submission.submissionDetails}</p>
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdministrativeRequestByAdminFrontend;