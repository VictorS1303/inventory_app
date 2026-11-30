import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { getStore } from "@netlify/blobs";
// src/pages/uploads/[...path].ts
var ____path__exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var imageStore = getStore("inventory-images");
var IMAGE_EXTENSIONS = {
	jpg: "image/jpeg",
	png: "image/png",
	webp: "image/webp"
};
var GET = async ({ params }) => {
	const [directory, fileName] = (params.path ?? "").split("/");
	if (!["users", "products"].includes(directory) || !fileName || !/^[0-9a-f-]{36}\.(jpg|png|webp)$/i.test(fileName)) return new Response("Not found", { status: 404 });
	const contentType = IMAGE_EXTENSIONS[fileName.split(".").pop() ?? ""];
	const image = await imageStore.get(`${directory}/${fileName}`, {
		type: "arrayBuffer",
		consistency: "strong"
	});
	if (!image) return new Response("Image not found", { status: 404 });
	return new Response(image, { headers: {
		"Content-Type": contentType,
		"Cache-Control": "public, max-age=31536000, immutable"
	} });
};
// \0virtual:astro:page:src/pages/uploads/[...path]@_@ts
var page = () => ____path__exports;
export { page };
