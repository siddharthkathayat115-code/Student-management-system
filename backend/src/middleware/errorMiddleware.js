// 404 for unknown routes
export const notFound = (req, res) => {
    res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
};

// Catches any error that was not handled in a controller
export const errorHandler = (err, req, res, next) => {
    console.error("Unhandled error:", err);
    res.status(err.status || 500).json({
        message: err.message || "Something went wrong on the server"
    });
};
