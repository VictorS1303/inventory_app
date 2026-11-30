import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { t as pool } from "./database_eP12CNR9.mjs";
import { g as registerSale } from "./queries_Jf6ugn8N.mjs";
import { f as validateSaleQuantityRegex } from "./regex_validators_CSYhY6ls.mjs";
// src/pages/apis/products/api-register-product-sale.ts
var api_register_product_sale_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var POST = async ({ request }) => {
	let client;
	try {
		const requestData = await request.json();
		const productId = requestData.product_id;
		const quantitySold = String(requestData.quantity_sold ?? "");
		if (!productId || typeof productId !== "string") return new Response(JSON.stringify({
			success: false,
			message: "Product ID is required"
		}), { status: 400 });
		const quantityValidation = validateSaleQuantityRegex(quantitySold);
		if (quantityValidation) return new Response(JSON.stringify({
			success: false,
			message: quantityValidation
		}), { status: 400 });
		client = await pool.connect();
		await client.query("BEGIN");
		const updatedStock = await registerSale(client, productId, Number(quantitySold));
		if (!updatedStock) {
			await client.query("ROLLBACK");
			return new Response(JSON.stringify({
				success: false,
				message: "Product not found or insufficient stock"
			}), { status: 409 });
		}
		await client.query("COMMIT");
		return new Response(JSON.stringify({
			success: true,
			message: "Sale registered successfully",
			data: updatedStock
		}), { status: 200 });
	} catch (error) {
		if (client) try {
			await client.query("ROLLBACK");
		} catch (rollbackError) {
			console.error("Failed to rollback sale:", rollbackError);
		}
		console.error("Failed to register sale:", error);
		return new Response(JSON.stringify({
			success: false,
			message: "Failed to register sale"
		}), { status: 500 });
	} finally {
		client?.release();
	}
};
// \0virtual:astro:page:src/pages/apis/products/api-register-product-sale@_@ts
var page = () => api_register_product_sale_exports;
export { page };
