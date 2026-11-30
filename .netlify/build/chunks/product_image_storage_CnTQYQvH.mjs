import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
// src/lib/utils/image_storage/product_image_storage.ts
var PRODUCT_IMAGE_DIRECTORY = path.join(process.cwd(), "public", "uploads", "products");
var PRODUCT_IMAGE_PUBLIC_PATH = "/uploads/products";
var IMAGE_EXTENSIONS = {
	"image/jpeg": ".jpg",
	"image/png": ".png",
	"image/webp": ".webp"
};
var saveProductImage = async (file) => {
	const extension = IMAGE_EXTENSIONS[file.type];
	if (!extension) throw new Error("Unsupported product image format.");
	const fileName = `${randomUUID()}${extension}`;
	await mkdir(PRODUCT_IMAGE_DIRECTORY, { recursive: true });
	await writeFile(path.join(PRODUCT_IMAGE_DIRECTORY, fileName), Buffer.from(await file.arrayBuffer()), { flag: "wx" });
	return `${PRODUCT_IMAGE_PUBLIC_PATH}/${fileName}`;
};
var deleteProductImage = async (imagePath) => {
	const fileName = path.basename(imagePath);
	if (imagePath !== `${PRODUCT_IMAGE_PUBLIC_PATH}/${fileName}`) throw new Error("Invalid product image path.");
	await unlink(path.join(PRODUCT_IMAGE_DIRECTORY, fileName));
};
export { saveProductImage as n, deleteProductImage as t };
