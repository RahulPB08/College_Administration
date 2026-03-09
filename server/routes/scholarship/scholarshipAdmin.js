import express from 'express';
import User from "../../models/User.models.js"
import { sendScholarshipEmail } from './sendScolarshipEmail.js';

const router = express.Router();

router.get("/api/scholarshipApplied", async (req, res) => {
    try {
        const users = await User.find({});
        const allApplications = [];

        for (const user of users) {
            for (const application of user.scholarshipApplied) {
                if (application.status === "Applied") {
                    allApplications.push({
                        userId: user._id,
                        scholarshipName: application.scholarshipName,
                        status: application.status,
                        mahadbtId: application.mahadbtId,
                        files: application.files
                    });
                }
            }
        }

        res.status(200).json(allApplications);
    } catch (error) {
        console.error("Error fetching scholarship applications:", error);
        res.status(500).json({ message: "Failed to fetch scholarship applications", error });
    }
});
router.patch("/api/scholarshipApplied/update", async (req, res) => {
    const { userId, scholarshipName, newStatus } = req.body;
  
    try {
      const user = await User.findById(userId);
      const email = user.email;
      if (!user) return res.status(404).json({ message: "User not found" });
  
      const application = user.scholarshipApplied.find(app => app.scholarshipName === scholarshipName);
      if (!application) return res.status(404).json({ message: "Application not found" });
  
      application.status = newStatus;
      await user.save();
      sendScholarshipEmail(email, scholarshipName, newStatus);
  
      res.status(200).json({ message: `Application ${newStatus}` });
    } catch (error) {
      console.error("Error updating scholarship status:", error);
      res.status(500).json({ message: "Failed to update application status", error });
    }
  });
  

export default router;