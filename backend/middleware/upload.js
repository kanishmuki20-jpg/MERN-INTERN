
import path from "path";
import multer from "multer";

// Store file in memory
const storage = multer.memoryStorage();

// Allow image files only
const fileFilter = (req, file, cb) => {
    const allowed = [".jpg", ".jpeg", ".png", ".gif"];

    if (allowed.includes(path.extname(file.originalname).toLowerCase())) {
        cb(null, true);
    } else {
        cb(new Error("Invalid file Type"), false);
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024
    }
});

export default upload;
