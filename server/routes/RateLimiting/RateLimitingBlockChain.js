import express from "express";
import rateLimit from "express-rate-limit";

const router = express.Router();

const limiter = rateLimit({
    windowMs: 20 * 1000,
    max: 1,
    keyGenerator: () => 'global',
    message: "Only one request is allowed every 20 seconds. Please try again later.",
    standardHeaders: true,
    legacyHeaders: false
});
const limiter2 = rateLimit({
    windowMs: 20 * 1000,
    max: 1,
    keyGenerator: () => 'global',
    message: "Only one request is allowed every 20 seconds. Please try again later.",
    standardHeaders: true,
    legacyHeaders: false
});

router.post("/api/vote", limiter, (req, res) => {
    const { email } = req.body;
    console.log(email);
    if (!email || typeof email !== "string" || !email.includes("@")) {
        return res.status(400).json({ error: "Valid email is required" });
    }
    res.json(true);
});
router.post("/api/regCandidateRateCheck", limiter2, (req, res) => {
    const { email } = req.body;
    console.log(email);
    if (!email || typeof email !== "string" || !email.includes("@")) {
        return res.status(400).json({ error: "Valid email is required" });
    }
    res.json(true);
});


export default router;