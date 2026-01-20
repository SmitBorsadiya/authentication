import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { getUser, login, logout, register } from "../controllers/AuthController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/user", authMiddleware, getUser);
router.post("/logout", authMiddleware, logout);

export default router;