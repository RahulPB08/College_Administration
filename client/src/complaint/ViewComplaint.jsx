import React, { useState, useEffect } from "react";
import { getComplaints } from "../contract/ContractInteract";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ViewComplaint = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentInputs, setCommentInputs] = useState({});
  const [visibleComments, setVisibleComments] = useState({});
  const navigate = useNavigate();
  const email = localStorage.getItem("email");
  const role = localStorage.getItem("role");
  console.log(role);

  const fetchFromIPFS = async (cid) => {
    try {
      const res = await fetch(`https://gateway.pinata.cloud/ipfs/${cid}`);
      const data = await res.json();
      return { cid, ...data };
    } catch (err) {
      console.error(`Failed to fetch CID ${cid}:`, err);
      return null;
    }
  };

  const fetchComments = async (cid) => {
    try {
      const res = await axios.get(
        `/api/complaint/getcommentoncomplaint?complaintCID=${cid}`
      );
      return res.data.comments || [];
    } catch (err) {
      console.error("Error fetching comments:", err);
      return [];
    }
  };

  const toggleComments = async (cid) => {
    if (visibleComments[cid]) {
      setVisibleComments((prev) => ({ ...prev, [cid]: null }));
    } else {
      const comments = await fetchComments(cid);
      setVisibleComments((prev) => ({ ...prev, [cid]: comments }));
    }
  };

  const handleInputChange = (cid, field, value) => {
    setCommentInputs((prev) => ({
      ...prev,
      [cid]: {
        ...prev[cid],
        [field]: value,
      },
    }));
  };

  const handleSubmitComment = async (cid) => {
    const { comment } = commentInputs[cid] || {};
    if (!comment) return;

    try {
      await axios.post("/api/complaint/addcommenttocomplaint", {
        complaintCID: cid,
        comment,
        by: email, // Use email from localStorage
      });
      setCommentInputs((prev) => ({
        ...prev,
        [cid]: { comment: "", by: email },
      }));
      toggleComments(cid); // refresh comments
    } catch (err) {
      console.error("Error submitting comment:", err);
    }
  };

  useEffect(() => {
    const fetchComplaints = async () => {
      try {
        setLoading(true);
        const cids = await getComplaints();
        const cidsArray = Array.from(cids);
        const promises = cidsArray.reverse().map((cid) => fetchFromIPFS(cid));
        const results = await Promise.all(promises);
        setComplaints(results.filter((item) => item !== null));
      } catch (err) {
        console.error("Error loading complaints:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchComplaints();
  }, []);

  useEffect(() => {
    const fetchCommentsForAll = async () => {
      const promises = complaints.map((complaint) =>
        fetchComments(complaint.cid)
      );
      const results = await Promise.all(promises);
      const commentsMap = complaints.reduce((acc, complaint, index) => {
        acc[complaint.cid] = results[index];
        return acc;
      }, {});
      setVisibleComments(commentsMap);
    };

    if (complaints.length > 0) {
      fetchCommentsForAll();
    }
  }, [complaints]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-100 to-gray-200 p-6 pt-25">
      <div className="flex justify-end mb-4 p-4">
        <button
          onClick={() => navigate("add")}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          + Add Complaint
        </button>
      </div>

      <h2 className="text-3xl font-bold text-center text-green-800 mb-8">
        Complaints Dashboard
      </h2>

      {loading ? (
        <div className="flex justify-center items-center h-40 text-green-600">
          <svg
            className="animate-spin h-6 w-6 mr-2"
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
          Fetching complaints from IPFS...
        </div>
      ) : complaints.length === 0 ? (
        <p className="text-center text-gray-600">No complaints found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {complaints.map((complaint, index) => (
            <div
              key={complaint.cid + index}
              className="bg-white shadow-md rounded-xl p-6 border border-green-200"
            >
              <h3 className="text-xl font-semibold text-green-700 mb-2">
                {complaint.subject || "No Subject"}
              </h3>
              <p className="text-gray-700 mb-2">
                {complaint.description || "No Description"}
              </p>
              <p className="text-xs text-gray-500 break-all mb-2">
                <span className="font-medium text-gray-600">CID:</span>{" "}
                {complaint.cid}
              </p>

              <button
                onClick={() => toggleComments(complaint.cid)}
                className="text-sm text-blue-600 hover:underline mb-4"
              >
                {visibleComments[complaint.cid]
                  ? "Hide Comments"
                  : "View Comments"}
              </button>

              {visibleComments[complaint.cid] && (
                <div className="mt-2">
                  <div className="bg-gray-100 p-2 rounded-md max-h-40 overflow-y-auto mb-2">
                    {visibleComments[complaint.cid].length === 0 ? (
                      <p className="text-sm text-gray-500">No comments yet.</p>
                    ) : (
                      visibleComments[complaint.cid].map((c, idx) => (
                        <div key={idx} className="mb-2">
                          <p className="text-gray-800 text-sm">
                            💬 {c.comment}
                          </p>
                          <p className="text-xs text-gray-500">— {c.by}</p>
                        </div>
                      ))
                    )}
                  </div>

                  {(role === "faculty" || role === "admin") && (
                    <div>
                      <input
                        type="text"
                        placeholder="Your Email"
                        className="w-full p-2 mb-2 border rounded-md text-sm bg-gray-100 cursor-not-allowed"
                        value={email || ""}
                        readOnly
                      />
                      <textarea
                        rows={2}
                        placeholder="Write a comment..."
                        className="w-full p-2 mb-2 border rounded-md text-sm"
                        value={commentInputs[complaint.cid]?.comment || ""}
                        onChange={(e) =>
                          handleInputChange(
                            complaint.cid,
                            "comment",
                            e.target.value
                          )
                        }
                      />
                      <button
                        onClick={() => handleSubmitComment(complaint.cid)}
                        className="bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700 text-sm"
                      >
                        Submit Comment
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewComplaint;
