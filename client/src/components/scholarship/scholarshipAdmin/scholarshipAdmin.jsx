import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ScholarshipAdmin = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchApplications = async () => {
    try {
      const res = await axios.get('/api/scholarshipApplied', { withCredentials: true });
      setApplications(res.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching applications:', err);
    }
  };

  const handleStatusUpdate = async (userId, scholarshipName, newStatus) => {
    try {
      await axios.patch('/api/scholarshipApplied/update', {
        userId,
        scholarshipName,
        newStatus,
      }, { withCredentials: true });

      fetchApplications(); // refresh list
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  useEffect(() => {
    fetchApplications();
    console.log('applications', applications);
  }, []);

  if (loading) return (
    <div className="flex justify-center items-center h-screen">
      <p className="text-2xl font-medium text-gray-700 animate-pulse">Loading applications...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-8 pt-30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">Scholarship Applications</h2>
        {applications.length === 0 ? (
          <p className="text-xl text-gray-500 text-center">No applications found.</p>
        ) : (
          <div className="space-y-6">
            {applications.map((app, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300"
              >
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-indigo-600 flex items-center">
                    <span className="mr-2">🎓</span> {app.scholarshipName}
                  </h3>
                  <p className="text-lg font-medium text-gray-700 mt-2">
                    <span className="font-semibold text-gray-900">Mahadbt ID:</span> {app.mahadbtId}
                  </p>
                  <p className="text-lg text-gray-700 mt-1">
                    <span className="font-semibold text-gray-900">Status:</span>{' '}
                    <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                      app.status === 'Accepted' ? 'bg-green-100 text-green-700' :
                      app.status === 'Rejected' ? 'bg-red-100 text-red-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {app.status}
                    </span>
                  </p>
                </div>

                <div className="my-6">
                  <p className="text-lg font-semibold text-gray-800 mb-3">Uploaded Documents:</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {app.files.map((file, i) => (
                      <div
                        key={i}
                        className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200"
                      >
                        <img
                          src={file}
                          alt={`Document ${i + 1}`}
                          className="w-full h-56 object-cover"
                          onError={(e) => {
                            e.target.style.display = 'none';
                          }}
                        />
                        <a
                          href={file}
                          target="_blank"
                          rel="noreferrer"
                          className="block text-center bg-indigo-50 text-indigo-600 font-medium py-3 hover:bg-indigo-100 transition-colors duration-200"
                        >
                          View Document {i + 1}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={() => handleStatusUpdate(app.userId, app.scholarshipName, 'Accepted')}
                    className="flex items-center bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors duration-200"
                  >
                    <span className="mr-2">✅</span> Approve
                  </button>
                  <button
                    onClick={() => handleStatusUpdate(app.userId, app.scholarshipName, 'Rejected')}
                    className="flex items-center bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors duration-200"
                  >
                    <span className="mr-2">❌</span> Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ScholarshipAdmin;