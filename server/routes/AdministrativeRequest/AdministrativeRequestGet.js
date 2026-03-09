import express from 'express';
import AdministrativeRequest from '../../models/AdministrativeRequestModel.models.js';

const router = express.Router();

// GET route to fetch open requests that the student has not submitted to
router.get("/api/getRequest", async (req, res) => {
  const { studentEmail } = req.query;

  if (!studentEmail) {
    return res.status(400).json({ error: "Student email is required" });
  }

  try {
    const openRequests = await AdministrativeRequest.find({
      status: "open",
      submissions: {
        $not: {
          $elemMatch: { studentEmail: studentEmail }
        }
      }
    });

    res.status(200).json({ data: openRequests });
  } catch (error) {
    console.error("Error fetching open requests:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
