import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) {
            return res.status(401).json({ message: "Access token required" });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();

    } catch (error) {
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ message: "Invalid access token" });
        }
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ message: "Access token expired" });
        }
        return res.status(401).json({ message: "Unauthorized" });
    }
};
