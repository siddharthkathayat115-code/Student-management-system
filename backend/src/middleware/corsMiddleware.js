// Allows the React frontend to call this API from the browser
export const corsMiddleware = (req, res, next) => {
    const origin = req.headers.origin;

    const allowed = [
        ...(process.env.CLIENT_URL || "")
            .split(",")
            .map((s) => s.trim().replace(/\/$/, ""))
            .filter(Boolean),
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://localhost:5175",
    ];

    if (origin && allowed.includes(origin)) {
        res.header("Access-Control-Allow-Origin", origin);
        res.header("Vary", "Origin");
    }

    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");

    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
};