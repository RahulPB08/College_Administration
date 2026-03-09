import express from 'express';
import Admin from "../../models/Admin.model.js";
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { createToken } from '../../service/Verify.service.js';

dotenv.config();
const router = express.Router();

// Admin Login Route
router.post('/api/admin/login', async (req, res) => {
    const { email, password, type } = req.body;

    console.log('Login attempt:', { email, type });
    console.log('Request body:', req.body);

    // Validate input
    if (!email || !password || !type) {

        return res.status(400).json({
            success: false,
            message: 'Please provide email, password, and user type'
        });
    }

    try {
        // Find admin and include password field
        const admin = await Admin.findOne({ email });
        console.log('Admin found:', admin);

        if (!admin) {

            return res.status(400).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        // Verify user type
        if (type !== 'admin') {
            return res.status(400).json({
                success: false,
                message: 'Invalid user type'
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            console.log('Password mismatch for admin:', email);
            return res.status(400).json({
                success: false,
                message: 'Invalid credentials'
            });
        }

        const token = jwt.sign(
            {
                userId: admin._id,
                email: admin.email,
                type: 'admin'
            },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        // Create a secure cookie with the token
        const cookie = await createToken(admin._id, 'admin');
        res.status(200)
            .cookie("token", cookie, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production', // Use secure cookies in production
                sameSite: 'strict',
                maxAge: 60 * 60 * 1000 // 1 hour
            })
            .json({
                success: true,
                token,
                user: {
                    id: admin._id,
                    email: admin.email,
                    name: admin.name,
                    role: 'admin'
                },
                message: 'Login successful'
            });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error, please try again later'
        });
    }
});


router.get('/api/admin/profile', async (req, res) => {
    const { email } = req.query;

    // Validate input
    if (!email) {
        return res.status(400).json({
            success: false,
            message: 'Email is required to fetch the profile'
        });
    }

    try {
        // Find admin by email
        const admin = await Admin.findOne({ email });

        if (!admin) {
            return res.status(404).json({
                success: false,
                message: 'Admin not found'
            });
        }
        // Return admin profile
        res.status(200).json({
            success: true,
            user: {
                id: admin._id,
                email: admin.email,
                name: admin.name,
                role: 'admin',
                isVerified: admin.isVerified
            }
        });
    } catch (error) {
        console.error('Error fetching admin profile:', error);
        res.status(500).json({
            success: false,
            message: 'Server error, please try again later'
        });
    }
});
export default router;