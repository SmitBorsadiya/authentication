import express from "express";
import authRoutes from "./auth.js";
import { PrismaClient } from "../generated/prisma/client.ts";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const rootRouter = express.Router();

// Create the MariaDB adapter factory with config object
// This avoids connection string parsing issues with empty password
const adapter = new PrismaMariaDb({
    host: "localhost",
    port: 3306,
    user: "root",
    password: "",
    database: "auth-db"
});

// Initialize PrismaClient with the adapter
export const prismaClient = new PrismaClient({
    adapter,
    log: ["query"]
});

rootRouter.use("/auth", authRoutes);

export default rootRouter;