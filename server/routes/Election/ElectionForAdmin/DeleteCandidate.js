import express from 'express';
import User from '../../../models/User.models.js';

const router = express.Router();

router.post('/api/election/delete-candidate', async (req, res) => {
    try {
        const { electionId, candidateId,reason } = req.body;
        // Find the user by candidateId
        const user = await User.findOne({ rollno: candidateId });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        user.regForElection = user.regForElection.map((election) => {
            if (election.id === electionId) {
                return { ...election, status: "Removed", resonToremove: reason };
            }
            return election;
        });
        await user.save();
        res.status(200).json({ message: 'Candidate removed successfully', user });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: 'Internal Server Error', error });
    }
})

export default router;