import express from 'express';
import User from '../../models/User.models.js';
import authenticateToken from '../../middleware/Auth.js';
const router = express.Router();

router.put('/api/election/add-candidateblockchain',authenticateToken, async (req, res) => {
    try {
        const { electionId, candidateId } = req.body;
console.log(electionId, candidateId )
        // Find the user by candidateId
        const user = await User.findOne({rollno: candidateId});
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        

        // Add the candidate to the election
        user.regForElection.push({id:electionId});
        await user.save();

        res.status(200).json({ message: 'Candidate added successfully', user });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Internal Server Error' });

}});

export default router;