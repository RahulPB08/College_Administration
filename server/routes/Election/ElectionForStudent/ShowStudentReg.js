import express from 'express';
import User from '../../../models/User.models.js';

const router = express.Router();

router.get("/api/election/get-candidate/:email", async (req, res) => {
    try {
        const { email } = req.params;
        // Find the user by email

        const user= await User.findOne({email: email});
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        const regForElection = user.regForElection;
       
        res.status(200).json({ message: 'User found', regForElection });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });
        
    }
})

export default router;