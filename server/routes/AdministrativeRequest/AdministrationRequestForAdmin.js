import express from 'express';
import AdministrativeRequest from '../../models/AdministrativeRequestModel.models.js';

const router = express.Router();

router.get('/api/getDocument', async (req, res) => {
    try {
        const openRequests = await AdministrativeRequest.find({});
        res.status(200).json({ data: openRequests });  
    } catch (error) {
        console.error("Error fetching open requests:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});

export default router;
