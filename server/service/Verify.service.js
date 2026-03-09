import jwt from "jsonwebtoken";


async function createToken(userId,role) {
    try {
        const token = jwt.sign({ id: userId ,role:role}, process.env.JWT_SECRET, { expiresIn: '24h' });
        return token;
    } catch (error) {
        console.error("Token creation failed:", error);
        throw new Error("Token creation failed");
    }
    
}

async function verifyToken(token) {
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        return decoded;
    } catch (error) {
        console.error("Token verification failed:", error);
        throw new Error("Invalid token");
    }
}
export { createToken, verifyToken };