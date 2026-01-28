import { z } from "zod";

export const userSchema = z.object({
    name: z.string()
        .min(3, "Name must be at least 3 characters long")
        .max(50, "Name must be at most 50 characters long")
        .trim(),
    email: z.string()
        .email("Invalid email address")
        .toLowerCase()
        .trim(),
    password: z.string()
        .min(6, "Password must be at least 6 characters long")
        .max(72)
});

export const loginSchema = z.object({
    email: z.string()
        .email("Invalid email address")
        .toLowerCase()
        .trim(),
    password: z.string()
        .min(6, "Password must be at least 6 characters long")
        .trim(),
});