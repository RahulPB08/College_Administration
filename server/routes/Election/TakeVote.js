import express from 'express';
import User from '../../models/User.models.js';
import authenticateToken from '../../middleware/Auth.js';
const router = express.Router();

router.put("/api/election/takeVote/:election",authenticateToken,async(req,res)=>{
try {
    const {election} = req.params;
    const {rollno} = req.body;
    // Find the user by rollno
    const user=await User.findOne({rollno:rollno});
    if(!user){
        return res.status(404).json({message:"user not found"});
    }
    // Check if the user has already voted in the election
    const hasVoted = user.isvoted.find((electionObj) => electionObj.id == election);
    if (hasVoted) {
        return res.status(400).json({ message: 'User has already voted in this election' });
    }
    // Add the election to the user's voted elections
    user.isvoted.push({ id: election });
    await user.save();
    res.status(200).json({ message: 'Vote cast successfully', user });
} catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal Server Error' });
}
})

export default router;