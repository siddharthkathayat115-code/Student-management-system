import fs from "fs/promises";
import path from "path";

export const removeFile = async (file) => {
    if (file) await fs.unlink(path.resolve(process.cwd(), "uploads", path.basename(file))).catch(() => {});
};
