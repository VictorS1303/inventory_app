import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { t as pool } from "./database_eP12CNR9.mjs";
import { a as deleteProductById } from "./queries_Jf6ugn8N.mjs";
// src/pages/apis/products/api-delete-product.ts
var api_delete_product_exports = /* @__PURE__ */ __exportAll({ DELETE: () => DELETE });
var errorResponse = (error, status) => {
	return new Response(JSON.stringify({
		success: false,
		error
	}), {
		status,
		headers: { "Content-Type": "application/json" }
	});
};
var DELETE = async ({ request }) => {
	let client = null;
	let transactionStarted = false;
	try {
		let requestData;
		try {
			requestData = await request.json();
		} catch {
			return errorResponse("Invalid request body", 400);
		}
		const productId = requestData.product_id;
		if (!productId || typeof productId !== "string") return errorResponse("Product ID is required", 400);
		client = await pool.connect();
		await client.query("BEGIN");
		transactionStarted = true;
		const deletedProduct = await deleteProductById(client, productId);
		if (!deletedProduct) {
			await client.query("ROLLBACK");
			transactionStarted = false;
			return errorResponse("Product not found", 404);
		}
		await client.query("COMMIT");
		transactionStarted = false;
		return new Response(JSON.stringify({
			success: true,
			message: "Product deleted successfully",
			data: deletedProduct
		}), {
			status: 200,
			headers: { "Content-Type": "application/json" }
		});
	} catch (error) {
		if (client && transactionStarted) try {
			await client.query("ROLLBACK");
		} catch (rollbackError) {
			console.error("Failed to rollback product deletion:", rollbackError);
		}
		console.error("Failed to delete product:", error);
		return errorResponse("Failed to delete product", 500);
	} finally {
		client?.release();
	}
};
// \0virtual:astro:page:src/pages/apis/products/api-delete-product@_@ts
var page = () => api_delete_product_exports;
export { page };
