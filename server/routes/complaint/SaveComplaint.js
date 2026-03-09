import express from 'express';
import { create } from 'ipfs-http-client';
import { ethers } from 'ethers';

const ipfs = create({ url: 'http://127.0.0.1:5001/api/v0' });

const router= express.Router();

router.post("/api/complaint/saveComplaint", async (req, res) => {
    const { complaintText } = req.body;
    if (!complaintText) {
        return res.status(400).json({ error: 'Complaint text is required' });
      }
      try {
        const { cid } = await ipfs.add(complaintText);
        const complaintHash = ethers.utils.formatBytes32String(cid.toString());
        res.json({ cid: cid.toString(), message: 'Complaint logged and CID saved to blockchain', complaintHash });
      } catch (error) {
        console.error("Error handling complaint:", error);
        res.status(500).json({ error: 'Error uploading complaint to IPFS or saving to blockchain' });
      }

})

export default router;