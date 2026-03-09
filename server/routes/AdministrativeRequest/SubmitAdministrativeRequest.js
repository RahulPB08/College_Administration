import express from 'express';
import AdministrativeRequest from '../../models/AdministrativeRequestModel.models.js';
import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import multer from 'multer';

const router = express.Router();

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const submissionStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'student-submissions',
        allowed_formats: ['jpg', 'jpeg', 'png', 'pdf', 'docx'],
        resource_type: 'auto',
    },
});

const upload = multer({
    storage: submissionStorage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
});

// Handle student response (either file or string)
router.post("/api/submitStudentResponse", upload.single("file"), async (req, res) => {
    try {
        const { requestId, studentEmail, submissionDetails, requirementsType } = req.body;

        if (!requestId || !studentEmail || !requirementsType) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        let finalSubmissionDetail;

        if (requirementsType === "file") {
            if (!req.file || !req.file.path) {
                return res.status(400).json({ error: "File is required for file-type submission" });
            }
            finalSubmissionDetail = req.file.path; // Cloudinary URL
        } else if (requirementsType === "String") {
            if (!submissionDetails || submissionDetails.trim() === "") {
                return res.status(400).json({ error: "Text submission is required" });
            }
            finalSubmissionDetail = submissionDetails.trim();
        } else {
            return res.status(400).json({ error: "Invalid requirementsType" });
        }

        const requestDoc = await AdministrativeRequest.findById(requestId);
        if (!requestDoc) {
            return res.status(404).json({ error: "Administrative request not found" });
        }

        requestDoc.submissions.push({
            studentEmail,
            submissionDetails: finalSubmissionDetail,
        });

        await requestDoc.save();

        res.status(200).json({ message: "Submission successful", submission: finalSubmissionDetail });
    } catch (error) {
        console.error("Error submitting student response:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

export default router;
