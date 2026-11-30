import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { t as pool } from "./database_eP12CNR9.mjs";
import { f as getProducts } from "./queries_Jf6ugn8N.mjs";
// src/pages/apis/products/api-read-products.ts
var api_read_products_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var errorResponse = (error, status) => {
	return new Response(JSON.stringify({
		success: false,
		error
	}), {
		status,
		headers: { "Content-Type": "application/json" }
	});
};
var GET = async () => {
	let client;
	try {
		client = await pool.connect();
		const products = await getProducts();
		return new Response(JSON.stringify({
			success: true,
			products
		}), {
			status: 200,
			headers: { "Content-Type": "application/json" }
		});
	} catch (error) {
		console.error("Failed to fetch products:", error);
		return errorResponse("Failed to fetch products", 500);
	} finally {
		client?.release();
	}
};
// \0virtual:astro:page:src/pages/apis/products/api-read-products@_@ts
var page = () => api_read_products_exports;
export { page };
