import multer from "multer";

const storage = multer.memoryStorage();

const uploadFile = multer({ storage }).fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "audio", maxCount: 1 },
]);

export default uploadFile;
