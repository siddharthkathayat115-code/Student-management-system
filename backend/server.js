import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";

import pool from "./src/config/db.js";
import createTables from "./src/config/initDb.js";

import authRoutes from "./src/routes/authRoutes.js";
import protectedRoutes from "./src/routes/protectedRoutes.js";
import studentRoutes from "./src/routes/studentRoutes.js";
import courseRoutes from "./src/routes/courseRoutes.js";

import { corsMiddleware } from "./src/middleware/corsMiddleware.js";
import { notFound, errorHandler } from "./src/middleware/errorMiddleware.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware (CORS must come first so the React app can call the API)
app.use(corsMiddleware);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api", protectedRoutes);
app.use("/api", studentRoutes);
app.use("/api", courseRoutes);

app.get("/", (req, res) => {
    res.send("EduTrack SMS Backend is running!");
});

app.get("/db-test", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");
        res.status(200).json({
            message: "EduTrack database connected successfully!",
            time: result.rows[0].now
        });
    } catch (error) {
        console.error("Database error:", error);
        res.status(500).json({ message: "Database connection failed" });
    }
});

// Must be last
app.use(notFound);
app.use(errorHandler);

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
