import jwt from "jsonwebtoken";
import { prismaClient } from "../routes/index.js";
import { loginSchema, userSchema } from "../schema/user.js";
import { compareSync, hashSync } from "bcrypt";

export const register = async (req, res) => {
    const data = userSchema.parse(req.body);
    if (!data.name || !data.email || !data.password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const user = await prismaClient.user.create({
        data: {
            name: data.name,
            email: data.email,
            password: hashSync(data.password, 10)
        }
    })

    return res.status(201).json({ message: "User registered successfully", user });
};

export const login = async (req, res) => {
    const data = loginSchema.parse(req.body);
    if (!data.email || !data.password) {
        return res.status(400).json({ message: "Please provide email and password" });
    }

    const user = await prismaClient.user.findFirst({
        where: {
            email: data.email
        }
    })
    if (!user) {
        return res.status(400).json({ message: "User not found" });
    }

    const isPasswordValid = await compareSync(data.password, user.password);
    if (!isPasswordValid) {
        return res.status(400).json({ message: "Invalid password" });
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET);

    return res.status(200).json({ message: "User logged in successfully", user, token });
};


export const getUser = async (req, res) => {
    const user = await prismaClient.user.findFirst({
        where: {
            id: req.user.id
        }
    })
    return res.status(200).json({ message: "User fetched successfully", user });
};

export const logout = async (req, res) => {
    return res.status(200).json({ message: "User logged out successfully" });
};