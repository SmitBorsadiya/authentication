import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { getUser, login, register } from "../controllers/authController.js";
import { validate } from "../middleware/validate.js";
import { userSchema, loginSchema } from "../schema/user.js";

const router = express.Router();

router.post("/register", validate(userSchema), register);
router.post("/login", validate(loginSchema), login);
router.get("/user", authMiddleware, getUser);

export default router;