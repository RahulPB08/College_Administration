import express from 'express';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';
import rateLimit from 'express-rate-limit';
import User from "../../models/User.models.js";

const router = express.Router();

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Create a store to track rate limits (in-memory by default)
// For production, consider using a more persistent store with Redis or MongoDB

// Global rate limiter - 500 requests per day for the entire route
const globalRateLimiter = rateLimit({
    windowMs: 24 * 60 * 60 * 1000, // 24 hours
    max: 500, // 500 requests per day for the entire route
    message: { message: "Too many requests from this API. Please try again tomorrow." },
    standardHeaders: true, // Return rate limit info in the `RateLimit-*` headers
    legacyHeaders: false, // Disable the `X-RateLimit-*` headers
});

// User-specific rate limiter - 3 requests per day per user
const userRateLimiter = rateLimit({
    windowMs: 24 * 60 * 60 * 1000, // 24 hours
    max: 3, // 3 requests per day per user
    message: { message: "You can only submit 3 scholarship applications per day. Please try again tomorrow." },
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req) => {
        // Use email as the key for rate limiting
        return req.body.email || req.ip;
    },
});

const submissionStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'student-submissions',
        allowed_formats: ['jpg', 'jpeg', 'png', 'gif'],
        resource_type: 'auto',
    },
});

// Configure multer for file uploads
const upload = multer({
    storage: submissionStorage,
    limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
});

// Apply both rate limiters to the scholarship application route
router.post(
    "/api/scholarshipApplied", 
    globalRateLimiter,
    userRateLimiter,
    upload.array("files", 10), 
    async(req, res) => {
        try {
            const { scholarshipName, email, mahadbtId } = req.body;
            const files = req.files.map(file => file.path); // Get the file URLs from Cloudinary
            
            console.log(files);
            
            if (!scholarshipName) {
                return res.status(400).json({ message: "Scholarship name is required" });
            }
            
            // Find the user and update their scholarship application
            const user = await User.findOne({email: email});
            console.log(user);
            
            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }
            
            user.scholarshipApplied.push({
                scholarshipName: scholarshipName,
                status: "Applied",
                mahadbtId: mahadbtId,
                files: files,
            });
            
            await user.save();
            res.status(200).json({ message: "Scholarship application submitted successfully", files });
        } catch (error) {
            console.error("Error uploading files:", error);
            res.status(500).json({ message: "Failed to upload files", error });
        }
    }
);

export default router;