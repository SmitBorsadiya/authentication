import jwt from "jsonwebtoken";
import { prismaClient } from "../config/prisma.js";
import { loginSchema, userSchema } from "../schema/user.js";
import { compare, hash } from "bcrypt";
import { errorResponse, successResponse } from "../utils/response.js";
import { logger } from "../utils/logger.js";

/**
 * Register a new user
 * @param {Request} req - The request object
 * @param {Response} res - The response object
 * @returns {Promise<Response>} JSON response with user data
 */
export const register = async (req, res) => {
    try {
        const data = userSchema.parse(req.body);

        const existingUser = await prismaClient.user.findUnique({
            where: { email: data.email }
        });
        if (existingUser) {
            return errorResponse(res, 400, "User already exists");
        }

        const hashedPassword = await hash(data.password, 10);

        const user = await prismaClient.user.create({
            data: {
                name: data.name,
                email: data.email,
                password: hashedPassword
            }
        })
        const { password, ...userWithoutPassword } = user;

        return successResponse(res, 201, "User registered successfully", userWithoutPassword);
    } catch (error) {
        if (error.name === "ZodError") {
            return errorResponse(res, 400, 'Validation failed', error.errors);
        }
        return errorResponse(res, 500, "Internal server error");
    }
};

/**
 * Login a user
 * @param {Request} req - The request object
 * @param {Response} res - The response object
 * @returns {Promise<Response>} JSON response with user data
 */
export const login = async (req, res) => {
    try {
        const data = loginSchema.parse(req.body);

        const user = await prismaClient.user.findUnique({
            where: { email: data.email }
        })
        if (!user) {
            return errorResponse(res, 404, "User not found");
        }

        const isPasswordValid = await compare(data.password, user.password);
        if (!isPasswordValid) {
            return errorResponse(res, 401, "Invalid credentials");
        }

        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "7d" });

        const { password, ...userWithoutPassword } = user;

        logger.info("User logged in: ", { userId: user.id });
        return successResponse(res, 200, "User logged in successfully", { user: userWithoutPassword, token });
    } catch (error) {
        if (error.name === "ZodError") {
            return errorResponse(res, 400, 'Validation failed', error.errors);
        }
        return errorResponse(res, 500, "Internal server error");
    }
};

/**
 * Get user details
 * @param {Request} req - The request object
 * @param {Response} res - The response object
 * @returns {Promise<Response>} JSON response with user data
 */
export const getUser = async (req, res) => {
    try {
        const user = await prismaClient.user.findUnique({ where: { id: req.user.id } })
        const { password, ...userWithoutPassword } = user;
        return successResponse(res, 200, "User fetched successfully", userWithoutPassword);
    } catch (error) {
        return errorResponse(res, 500, "Internal server error");
    }
};
