import express from 'express';
import Complaint from "../../models/Complaint.models.js"

const router = express.Router();

router.post("/api/complaint/addcommenttocomplaint", async (req, res) => {
    const { complaintCID, comment, by } = req.body;

    if (!complaintCID || !comment || !by) {
        return res.status(400).json({ message: "complaintCID, comment, and by are required" });
    }

    const commentObj = { comment, by };

    try {
        // Try to find and update existing complaint
        let updatedComplaint = await Complaint.findOneAndUpdate(
            { complaintCID },
            { $push: { comments: commentObj } },
            { new: true }
        );

        // If not found, create a new complaint
        if (!updatedComplaint) {
            const newComplaint = new Complaint({
                complaintCID,
                comments: [commentObj],
            });

            updatedComplaint = await newComplaint.save();
        }

        res.status(200).json({ message: "Comment added successfully", updatedComplaint });
    } catch (error) {
        console.error("Error adding comment:", error);
        res.status(500).json({ message: "Internal server error" });
    }
});

router.get("/api/complaint/getcommentoncomplaint", async (req, res) => {
    const { complaintCID } = req.query;

    if (!complaintCID) {
        return res.status(400).json({ message: "complaintCID is required" });
    }

    try {
        const complaint = await Complaint.findOne({ complaintCID });

        if (!complaint) {
            return res.status(404).json({ message: "Complaint not found" });
        }

        res.status(200).json({ comments: complaint.comments });
    } catch (error) {
        console.error("Error fetching comments:", error);
        res.status(500).json({ message: "Internal server error" });
    }
})

export default router;