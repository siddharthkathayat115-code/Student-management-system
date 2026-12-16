// Allows the React frontend (Vite) to call this API from the browser
export const corsMiddleware = (req, res, next) => {
    const origin = process.env.CLIENT_URL || "http://localhost:5173";

    res.header("Access-Control-Allow-Origin", origin);
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");

    // Browsers send an OPTIONS "preflight" request first
    if (req.method === "OPTIONS") {
        return res.sendStatus(204);
    }

    next();
};
