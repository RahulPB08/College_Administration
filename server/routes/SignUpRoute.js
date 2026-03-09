import express from "express";
import User from "../models/User.models.js";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import transporter from "../config/NodeMailer.js"; 
dotenv.config();

const router = express.Router();
const otpStore = new Map();

const emailPattern = /@sggs\.ac\.in$/;
const rollnoPattern = /^\d{4}[a-zA-Z]{3}\d{3}$/;

router.post('/api/send-otp', async (req, res) => {
  try {
    const { email, name, rollno } = req.body;

    if (!email || !name || !rollno) {
      return res.status(400).send({ message: "Email, name, roll number, and type are required" });
    }

    if (!emailPattern.test(email)) {
      return res.status(400).send({ message: "Email must be from the sggs.ac.in domain." });
    }

    if (!rollnoPattern.test(rollno)) {
      return res.status(400).send({ message: "Roll number must follow the format YYYYXXXNNN." });
    }

    const otp = crypto.randomInt(1000, 9999).toString();
    otpStore.set(email, { otp, expiresAt: Date.now() + 2 * 60 * 1000 }); // OTP expires in 2 minutes
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Your OTP Code",
      text: `Your OTP is ${otp}. It is valid for 2 minutes.`, // Plain text fallback
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border-radius: 10px; box-shadow: 0 0 10px rgba(0,0,0,0.1); border-top: 5px solid #4285f4;">
          <div style="text-align: center; padding-bottom: 20px;">
            <h1 style="color: #4285f4; margin-bottom: 0;">Authentication Required</h1>
            <p style="color: #666; font-size: 16px; margin-top: 5px;">Your Secure One-Time Password</p>
          </div>
          
          <div style="background-color: #f9f9f9; border-radius: 8px; padding: 20px; margin: 20px 0;">
            <p style="font-size: 16px; color: #333;">Your One-Time Password (OTP) is:</p>
            
            <div style="background: linear-gradient(135deg, #4285f4, #34a853); border-radius: 8px; padding: 20px; margin: 15px 0; text-align: center;">
              <h2 style="color: white; font-size: 28px; letter-spacing: 8px; margin: 0; font-weight: 600;">${otp}</h2>
            </div>
            
            <p style="font-size: 14px; color: #666; margin-top: 20px;">This OTP will expire in <span style="color: #d23f31; font-weight: bold;">2 minutes</span>.</p>
          </div>
          
          <div style="background-color: #fafafa; border-left: 4px solid #fbbc05; padding: 12px; margin-top: 20px;">
            <p style="color: #666; font-size: 14px; margin: 0;">For security reasons, please do not share this OTP with anyone.</p>
          </div>
          
          <div style="text-align: center; margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
            <p style="color: #888; font-size: 12px;">If you did not request this OTP, please ignore this email.</p>
          </div>
        </div>
      `
    });

    console.log(`OTP sent to ${email}: ${otp}`);
    res.status(200).send({ message: "OTP sent successfully" });
  } catch (error) {
    console.error("Error sending OTP:", error);
    res.status(500).send({ message: "Error sending OTP" });
  }
});

router.post('/api/verify-otp', (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).send({ message: "Email and OTP are required" });
    }

    const storedOtpData = otpStore.get(email);
    if (!storedOtpData) {
      return res.status(400).send({ message: "OTP expired or not found" });
    }
    if (storedOtpData.otp !== otp) {
      return res.status(400).send({ message: "Invalid OTP" });
    }

    if (storedOtpData.expiresAt < Date.now()) {
      otpStore.delete(email); 
      return res.status(400).send({ message: "OTP expired" });
    }

    otpStore.delete(email); 
    res.status(200).send({ success: true, message: "OTP verified successfully" });
  } catch (error) {
    console.error("Error verifying OTP:", error);
    res.status(500).send({ message: "Error verifying OTP" });
  }
});

router.post('/api/users', async (req, res) => {
  try {
    const { email, password, rollno, name } = req.body;

    if (!email || !password || !rollno || !name) {
      return res.status(400).send({ message: "Email, password, name, roll number, and type are required" });
    }

    if (!emailPattern.test(email)) {
      return res.status(400).send({ message: "Email must be from the sggs.ac.in domain." });
    }

    if (!rollnoPattern.test(rollno)) {
      return res.status(400).send({ message: "Roll number must follow the format YYYYXXXNNN." });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).send({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const username = `${name.toLowerCase()}${crypto.randomInt(1000, 9999)}`;

    const newUser = new User({
      name: name,
      rollno: rollno,
      email: email,
      type: "Student",
      username: username,
      password: hashedPassword,
    });

    await newUser.save();

    console.log("User saved:", newUser);
    res.status(201).send({ message: "User registered successfully", username });
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).send({ message: "Error registering user" });
  }
});

export default router;
