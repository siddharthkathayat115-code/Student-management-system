
const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174",
    "http://127.0.0.1:5175"
];

// Add any additional frontend URL from environment variables
if (process.env.CLIENT_URL) {
    process.env.CLIENT_URL
        .split(",")
        .map(origin => origin.trim())
        .filter(Boolean)
        .forEach(origin => allowedOrigins.push(origin));
}

export const corsMiddleware = (req, res, next) => {
    const origin = req.headers.origin;

    if (origin && allowedOrigins.includes(origin)) {
        res.header("Access-Control-Allow-Origin", origin);
        res.header("Vary", "Origin");
    }

    res.header(
        "Access-Control-Allow-Headers",
        "Content-Type, Authorization"
    );

    res.header(
        "Access-Control-Allow-Methods",
        "GET, POST, PUT, PATCH, DELETE, OPTIONS"
    );

    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
};
