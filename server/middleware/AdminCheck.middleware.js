import Faculty from '../models/FacultyUse.models.js';
import {verifyToken} from '../service/Verify.service.js';

async function adminCheck(req, res, next) {
    try {
        let token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            return res.status(401).json({ message: 'Unauthorized' });
        }

        const decoded = await verifyToken(token);
        const user = await Faculty.findById(decoded.id).select('+password');

        if (!user) {
            return res.status(401).json({ message: 'User not found' });
        }

        if (user.type !== 'admin') {
            return res.status(403).json({ message: 'Forbidden' });
        }

        req.user = user;
        next();
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
}

export default adminCheck;