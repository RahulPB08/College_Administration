import React, { useState, useEffect } from "react";
import axios from "axios";
import { motion } from "framer-motion";

const ScholarshipStudent = () => {
  const [history, setHistory] = useState([]);
  const [scholarshipName, setScholarshipName] = useState("");
  const [mahadbtId, setMahadbtId] = useState("");
  const [documents, setDocuments] = useState([{ docName: "", file: null }]);
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const token = localStorage.getItem("token");
  const email = localStorage.getItem("email");

  const handleChange = (index, field, value) => {
    const updated = [...documents];
    updated[index][field] = value;
    setDocuments(updated);
  };

  const addDocumentField = () => {
    setDocuments([...documents, { docName: "", file: null }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!scholarshipName || !mahadbtId) {
      alert("Please fill in Scholarship Name and MAHADBT ID");
      return;
    }

    const formData = new FormData();
    formData.append("scholarshipName", scholarshipName);
    formData.append("mahadbtId", mahadbtId);
    formData.append("email", email);

    documents.forEach((doc) => {
      if (doc.file) {
        formData.append("files", doc.file);
      }
    });

    try {
      setLoading(true);
      setSuccessMsg("");
      const response = await axios.post("/api/scholarshipApplied", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      setSuccessMsg("🎉 Scholarship application submitted successfully!");
      fetchHistory();
    } catch (error) {
      console.error("Error submitting:", error);
      alert("Error submitting application.");
    } finally {
      setLoading(false);
    }
  };

  const fetchHistory = async () => {
    try {
      const response = await axios.get(
        `http://localhost:4000/api/profile/${email}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      // Check if the data and scholarshipApplied are defined
      if (response.data && response.data.data && Array.isArray(response.data.data.scholarshipApplied)) {
        setHistory(response.data.data.scholarshipApplied);
      } else {
        setHistory([]);  // Fallback to an empty array if the data isn't valid
      }
    } catch (error) {
      console.error("Error fetching history:", error);
      setHistory([]);  // Fallback to an empty array on error
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const renderHistorySection = (status, title, color, bg) => {
    const filtered = history.filter((app) => app.status === status);
    return (
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={`p-6 rounded-xl shadow-md mb-6 border ${bg}`}
      >
        <h3 className={`text-xl font-bold mb-4 ${color}`}>{title}</h3>
        {filtered.length === 0 ? (
          <p className="text-gray-500">
            No {status.toLowerCase()} applications found.
          </p>
        ) : (
          <div className="grid gap-4">
            {filtered.map((app, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl border p-4 shadow-sm transition-all"
              >
                <h4 className="text-lg font-semibold">{app.scholarshipName}</h4>
                <p className="text-gray-600">MAHADBT ID: {app.mahadbtId}</p>
                <p className={`mt-2 font-medium ${color}`}>
                  Status: {app.status}
                </p>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    );
  };

  return (
    <div className="px-6 py-12 mt-20 max-w-4xl mx-auto">
      {/* Apply for Scholarship Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white p-8 rounded-2xl shadow-xl mb-20 border"
      >
        <h2 className="text-3xl font-bold mb-6 text-center text-blue-700">
          🎓 Apply for Scholarship
        </h2>

        {successMsg && (
          <div className="mb-4 p-4 text-green-700 bg-green-100 border border-green-300 rounded text-center">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            type="text"
            placeholder="Scholarship Name"
            value={scholarshipName}
            onChange={(e) => setScholarshipName(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <input
            type="text"
            placeholder="MAHADBT ID"
            value={mahadbtId}
            onChange={(e) => setMahadbtId(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          {documents.map((doc, index) => (
            <div key={index} className="space-y-2">
              <input
                type="text"
                placeholder={`📄 Document ${index + 1} Name`}
                value={doc.docName}
                onChange={(e) => handleChange(index, "docName", e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg"
              />

              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg cursor-pointer hover:bg-blue-700 transition">
                  <span className="text-lg">📎</span> {/* File upload icon */}
                  <span>Choose File</span>
                  <input
                    type="file"
                    onChange={(e) =>
                      handleChange(index, "file", e.target.files[0])
                    }
                    className="hidden"
                    accept="image/*"
                    required
                  />
                </label>

                <span className="text-sm text-gray-600 truncate max-w-xs">
                  {doc.file ? (
                    <>
                      ✅ <span className="font-medium">{doc.file.name}</span>
                    </>
                  ) : (
                    <>📂 No file chosen yet</>
                  )}
                </span>
              </div>
            </div>
          ))}

          <button
            type="button"
            onClick={addDocumentField}
            className="text-blue-700 bg-blue-100 px-4 py-2 rounded-lg hover:bg-blue-200 transition"
          >
            ➕ Add Another Document
          </button>

          {loading && (
            <div className="text-yellow-700 bg-yellow-100 border border-yellow-300 rounded p-3 text-center">
              📤 Submitting your application... Please don’t reload or close the
              tab.
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full flex items-center justify-center gap-2 text-white font-semibold py-3 rounded-lg transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {loading ? (
              <>
                <svg
                  className="animate-spin h-5 w-5 text-white"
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
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8z"
                  />
                </svg>
                Submitting...
              </>
            ) : (
              "Submit Application"
            )}
          </button>
        </form>
      </motion.section>

      {/* Scholarship History */}
      <motion.section
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-20"
      >
        <h2 className="text-3xl font-bold mb-10 text-center text-indigo-700">
          📜 Scholarship History
        </h2>

        {history?.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">
            No scholarship history found.
          </p>
        ) : (
          <>
            {renderHistorySection(
              "Applied",
              "🕓 Applied Applications",
              "text-yellow-600",
              "bg-yellow-50"
            )}
            {renderHistorySection(
              "Accepted",
              "✅ Approved Applications",
              "text-green-600",
              "bg-green-50"
            )}
            {renderHistorySection(
              "Rejected",
              "❌ Rejected Applications",
              "text-red-600",
              "bg-red-50"
            )}
          </>
        )}
      </motion.section>
    </div>
  );
};

export default ScholarshipStudent;
