import jwt from "jsonwebtoken";

const SECRET_KEY = "your_secret_key_here"; // same as used in your index.js

// ✅ Middleware function to verify token
const verifyToken = (req, res, next) => {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; // Bearer <token>

    if (!token) {
        return res.status(403).json({ message: "Access denied. No token provided." });
    }

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded; // attach decoded info to request
        console.log(" Decoded Token Data:", decoded); // <-- print here
        next();
    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token" });
    }
};

export default verifyToken;
