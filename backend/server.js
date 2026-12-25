
import path from "path";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";

import pool from "./src/config/db.js";
import createTables from "./src/config/initDb.js";

import authRoutes from "./src/routes/authRoutes.js";
import protectedRoutes from "./src/routes/protectedRoutes.js";
import studentRoutes from "./src/routes/studentRoutes.js";
import courseRoutes from "./src/routes/courseRoutes.js";

import assignmentRoutes from "./src/routes/assignmentRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors({
    origin: [
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
        "http://localhost:5176"
    ],
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(
    "/uploads",
    express.static(path.resolve(process.cwd(), "uploads"))
);

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Student Management System API is running"
    });
});

app.get("/db-test", async (req, res) => {
    try {
        const result = await pool.query("SELECT NOW()");

        res.status(200).json({
            success: true,
            message: "Database connected successfully",
            time: result.rows[0].now
        });
    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            success: false,
            message: "Database connection failed"
        });
    }
});

app.use("/api/auth", authRoutes);
app.use("/api", protectedRoutes);
app.use("/api", studentRoutes);
app.use("/api", courseRoutes);
app.use("/api", assignmentRoutes);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API route not found"
    });
});

app.use((err, req, res, next) => {
    console.error("Server error:", err.message);

    res.status(err.statusCode || (err.code?.startsWith("LIMIT_") ? 400 : 500)).json({
        success: false,
        message: err.message || "Internal server error"
    });
});

const startServer = async () => {
    try {
        await createTables();

        app.listen(PORT, () => {
            console.log(
                `Student Management System API running on port ${PORT}`
            );
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();
