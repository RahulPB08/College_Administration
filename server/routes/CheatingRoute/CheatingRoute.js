import express from 'express';
import Cheating from '../../models/CheatingSchema.models.js';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import streamifier from 'streamifier';
import User from '../../models/User.models.js';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = multer.memoryStorage();
const upload = multer({ storage });
const router = express.Router();

// POST cheating report
router.post('/api/cheating', upload.single('proof'), async (req, res) => {
  try {
    const { studentEmail, subject, description } = req.body;

    if (!studentEmail || !subject || !description || !req.file) {
      return res.status(400).json({
        message: 'All fields are required: studentEmail, subject, description, and proof image',
      });
    }

    const uploadStream = (fileBuffer) => {
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream((error, result) => {
          if (error) reject(error);
          else resolve(result);
        });
        streamifier.createReadStream(fileBuffer).pipe(stream);
      });
    };

    let result;
    try {
      result = await uploadStream(req.file.buffer);
    } catch (uploadError) {
      console.error('Error uploading to Cloudinary:', uploadError);
      return res.status(500).json({ message: 'Error uploading proof image' });
    }

    const newReport = new Cheating({
      studentEmail,
      subject,
      description,
      proof: result.secure_url,
    });

    await newReport.save();

    const student=await User.findOne({email:studentEmail});
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    student.remark.push({
      proof: result.secure_url,
      subject: subject,
      description: description,
    });
    await student.save();

    res.status(201).json({
      message: 'Cheating report submitted successfully',
      data: newReport,
    });
  } catch (error) {
    console.error('Error submitting cheating report:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET all cheating reports
router.get('/api/cheating', async (req, res) => {
  try {
    const reports = await Cheating.find().sort({ createdAt: -1 });
    res.status(200).json(reports);
  } catch (error) {
    console.error('Error fetching reports:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
