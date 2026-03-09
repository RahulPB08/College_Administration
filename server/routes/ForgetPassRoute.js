import express from 'express';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import User from '../models/User.models.js';
import transporter from '../config/NodeMailer.js';

const router = express.Router();
const otpStore = new Map(); // Store OTPs in memory (email: { otp, expiresAt, attempts })

// Endpoint for requesting a password reset OTP
router.post('/api/forgot-password', async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: 'Email is required'
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User with this email does not exist'
            });
        }

        // Check if an OTP already exists and hasn't expired
        const existingOtp = otpStore.get(email);
        if (existingOtp && existingOtp.expiresAt > Date.now()) {
            const timeLeft = Math.ceil((existingOtp.expiresAt - Date.now()) / 1000);
            return res.status(429).json({
                success: false,
                message: `Please wait ${timeLeft} seconds before requesting a new OTP`
            });
        }

        const otp = crypto.randomInt(1000, 9999).toString();
        otpStore.set(email, {
            otp,
            expiresAt: Date.now() + 3 * 60 * 1000, // 3 minutes
            attempts: 0
        });

        await transporter.sendMail({
            from: process.env.EMAIL_FROM,
            to: email,
            subject: 'Password Reset OTP',
            text: `Your OTP for password reset is ${otp}. It is valid for 3 minutes.`,
            html: `
                <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.1); border-top: 5px solid #3f51b5;">
                    <div style="text-align: center; padding-bottom: 20px;">
                        <h1 style="color: #3f51b5; margin-bottom: 0;">Password Reset</h1>
                        <p style="color: #666; font-size: 16px; margin-top: 5px;">Secure Authentication Required</p>
                    </div>
                    
                    <div style="background-color: #f9f9f9; border-radius: 8px; padding: 20px; margin: 20px 0;">
                        <p style="font-size: 16px; color: #333; margin-bottom: 15px;">Hello,</p>
                        <p style="font-size: 16px; color: #333;">Your One-Time Password (OTP) for password reset is:</p>
                        
                        <div style="background: linear-gradient(135deg, #3f51b5, #2196f3); border-radius: 8px; padding: 20px; margin: 15px 0; text-align: center;">
                            <h2 style="color: white; font-size: 28px; letter-spacing: 8px; margin: 0; font-weight: 600;">${otp}</h2>
                        </div>
                        
                        <p style="font-size: 14px; color: #666; margin-top: 20px;">This OTP will expire in <span style="color: #f44336; font-weight: bold;">3 minutes</span>.</p>
                    </div>
                    
                    <div style="background-color: #fafafa; border-left: 4px solid #ff9800; padding: 12px; margin-top: 20px;">
                        <p style="color: #666; font-size: 14px; margin: 0;">For security reasons, please do not share this OTP with anyone. Our team will never ask for your OTP.</p>
                    </div>
                    
                    <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
                        <p style="color: #888; font-size: 12px;">If you did not request a password reset, please ignore this email or contact support.</p>
                        <p style="color: #888; font-size: 12px;">© ${new Date().getFullYear()} Student Section SGGSIE&T Nanded All rights reserved.</p>
                    </div>
                </div>
            `
        });

        console.log('OTP sent successfully:', otp);
        res.status(200).json({
            success: true,
            message: 'OTP sent successfully'
        });

    } catch (error) {
        console.error('Error sending OTP:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to send OTP. Please try again later.'
        });
    }
});

router.post('/api/forgot/verify-otp', (req, res) => {
    try {
        const { email, otp } = req.body;

        console.log("Received OTP verification request:", { email, otp }); // Log the received data

        if (!email || !otp) {
            return res.status(400).json({
                success: false,
                message: "Both email and OTP are required"
            });
        }

        const storedOtpData = otpStore.get(email); // Get OTP data by email
        console.log("Stored OTP Data:", storedOtpData); // Log the stored OTP data

        // Check if OTP exists
        if (!storedOtpData) {
            return res.status(404).json({
                success: false,
                message: "No OTP found. Please request a new OTP"
            });
        }

        // Check if OTP has expired
        if (storedOtpData.expiresAt < Date.now()) {
            otpStore.delete(email);
            return res.status(401).json({
                success: false,
                message: "OTP has expired. Please request a new OTP"
            });
        }

        // Check maximum attempts
        if (storedOtpData.attempts >= 3) {
            otpStore.delete(email);
            return res.status(429).json({
                success: false,
                message: "Maximum attempts reached. Please request a new OTP"
            });
        }

        // Increment attempts
        storedOtpData.attempts += 1;
        otpStore.set(email, storedOtpData);

        // Verify OTP
        if (storedOtpData.otp !== otp) { // Compare stored OTP with the provided OTP
            const remainingAttempts = 3 - storedOtpData.attempts;
            return res.status(401).json({
                success: false,
                message: `Invalid OTP. ${remainingAttempts} attempts remaining`
            });
        }

        // OTP verified successfully
        otpStore.delete(email);
        res.status(200).json({
            success: true,
            message: "OTP verified successfully"
        });

    } catch (error) {
        console.error("Error verifying OTP:", error);
        res.status(500).json({
            success: false,
            message: "Failed to verify OTP. Please try again"
        });
    }
});


router.post('/api/reset-password', async (req, res) => {
    try {
        const { email, newPassword } = req.body;

        if (!email || !newPassword) {
            return res.status(400).json({
                success: false,
                message: 'Email and new password are required'
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User with this email does not exist'
            });
        }

        // Password validation
        if (newPassword.length < 6) {
            return res.status(400).json({
                success: false,
                message: 'Password must be at least 6 characters long'
            });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        await user.save();

        res.status(200).json({
            success: true,
            message: 'Password updated successfully'
        });

    } catch (error) {
        console.error('Error updating password:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update password. Please try again'
        });
    }
});

export default router;
