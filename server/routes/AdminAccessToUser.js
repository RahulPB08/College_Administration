import User from "../models/User.models.js";

import express from "express";
const router = express.Router();

router.get("/api/adminAccessToUser/:id", async (req, res) => {

    try {
        const { id } = req.params;
        const users = await User.find({rollno:id}).select("-password"); // Exclude password field
        res.status(200).json(users);
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ message: "Internal server error" });
    }
})

export default router;