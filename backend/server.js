
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

import pool from "./src/config/db.js";
import createTables from "./src/config/initDb.js";

import authRoutes from "./src/routes/authRoutes.js";
import protectedRoutes from "./src/routes/protectedRoutes.js";
import studentRoutes from "./src/routes/studentRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Authentication routes
app.use("/api/auth", authRoutes);

// Protected dashboard routes
app.use("/api", protectedRoutes);

// Student management routes
app.use("/api", studentRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("EduTrack SMS Backend is running!");
});

// Database test route
app.get("/db-test", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");

        res.status(200).json({
            message: "EduTrack database connected successfully!",
            time: result.rows[0].now
        });

    } catch (error) {
        console.error("Database error:", error);

        res.status(500).json({
            message: "Database connection failed"
        });
    }
});

// Start server
const startServer = async () => {
    try {
        await createTables();

        app.listen(PORT, () => {
            console.log(`EduTrack SMS server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error);
    }
};

startServer();
