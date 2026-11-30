import { randomUUID } from "node:crypto";
import { getStore } from "@netlify/blobs";
// src/lib/utils/image_storage/product_image_storage.ts
var PRODUCT_IMAGE_PUBLIC_PATH = "/uploads/products";
var IMAGE_EXTENSIONS = {
	"image/jpeg": ".jpg",
	"image/png": ".png",
	"image/webp": ".webp"
};
var imageStore = getStore("inventory-images");
var saveProductImage = async (file) => {
	const extension = IMAGE_EXTENSIONS[file.type];
	if (!extension) throw new Error("Unsupported product image format.");
	const fileName = `${randomUUID()}${extension}`;
	await imageStore.set(`products/${fileName}`, Buffer.from(await file.arrayBuffer()), { metadata: { contentType: file.type } });
	return `${PRODUCT_IMAGE_PUBLIC_PATH}/${fileName}`;
};
var deleteProductImage = async (imagePath) => {
	const fileName = imagePath.split("/").pop() ?? "";
	if (imagePath !== `${PRODUCT_IMAGE_PUBLIC_PATH}/${fileName}` || !/^[0-9a-f-]{36}\.(jpg|png|webp)$/i.test(fileName)) throw new Error("Invalid product image path.");
	await imageStore.delete(`products/${fileName}`);
};
export { saveProductImage as n, deleteProductImage as t };
