
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { randomUUID } from "crypto";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadDirectory = path.resolve(__dirname, "../../uploads");

if (!fs.existsSync(uploadDirectory)) {
    fs.mkdirSync(uploadDirectory, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDirectory);
    },

    filename: (req, file, cb) => {
        const extension = {
            "image/jpeg": ".jpg",
            "image/png": ".png",
            "image/webp": ".webp"
        }[file.mimetype];

        cb(null, `profile-${Date.now()}-${randomUUID()}${extension}`);
    }
});

const fileFilter = (req, file, cb) => {
    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        const error = new Error(
            "Only JPG, PNG and WEBP images are allowed."
        );

        error.statusCode = 400;
        cb(error);
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024
    }
});

export const uploadProfilePicture = upload.single("profilePicture");

// Assignment and submission files
export const uploadDocument = multer({
    storage: multer.diskStorage({
        destination: uploadDirectory,
        filename: (req, file, cb) => cb(null, `doc-${randomUUID()}${path.extname(file.originalname).toLowerCase()}`)
    }),
    fileFilter: (req, file, cb) => {
        if (/\.(pdf|docx|zip|png|jpe?g)$/i.test(file.originalname)) return cb(null, true);
        cb(Object.assign(new Error("Only PDF, DOCX, ZIP, JPG and PNG files are allowed."), { statusCode: 400 }));
    },
    limits: { fileSize: 5 * 1024 * 1024 }
}).single("file");
