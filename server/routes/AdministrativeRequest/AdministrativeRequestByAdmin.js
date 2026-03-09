import express from 'express';
import AdministrativeRequest from '../../models/AdministrativeRequestModel.models.js';

const router = express.Router();

// POST route to create a new administrative request
router.post("/api/putrequiremnet", async (req, res) => {
  try {
    const { title, requirements, requirementsType, dueDate } = req.body;

    if (!title || !requirements || !requirementsType) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const newRequest = new AdministrativeRequest({
      title,
      requirements,
      requirementsType,
      dueDate,
    });

    const savedRequest = await newRequest.save();
    res.status(201).json({ message: "Request submitted successfully", data: savedRequest });
  } catch (error) {
    console.error("Error in submitting request:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;


