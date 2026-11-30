const fs = require("node:fs/promises");
const path = require("node:path");
const sharp = require("sharp");

const uploadDirectory = path.resolve(process.env.UPLOAD_DIR);

async function saveImage(buffer, filename) {
    const thumbDirectory = path.join(uploadDirectory, "thumb");
    const fullDirectory = path.join(uploadDirectory, "full");

    await Promise.all([
        sharp(buffer).toFile(path.join(fullDirectory, filename)),
        sharp(buffer)
            .resize({ width: 500, height: 500, fit: "inside", withoutEnlargement: true })
            .toFile(path.join(thumbDirectory, filename))
    ]);
}

async function deleteImageFile(image) {
    const filename = image?.path;
    if (typeof filename !== "string" || !filename) {
        return;
    }

    try {
        await fs.unlink(path.join(uploadDirectory, 'thumb', filename));
        await fs.unlink(path.join(uploadDirectory, 'full', filename));
    } catch (error) {
        if (error.code !== "ENOENT") {
            throw error;
        }
    }
}

module.exports = { uploadDirectory, saveImage, deleteImageFile };
