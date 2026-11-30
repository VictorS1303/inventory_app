import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { t as pool } from "./database_g-OfOdBw.mjs";
import { n as saveProductImage, t as deleteProductImage } from "./product_image_storage_CnTQYQvH.mjs";
import { c as validateProductOpeningStockAmountRegex, i as validateProductCategoryRegex, l as validateProductPurchasePriceRegex, n as PRODUCT_SALES_PRICE_MIN, r as validateImageRegex, s as validateProductNameRegex, t as PRODUCT_PURCHASE_PRICE_MIN, u as validateProductSalesPriceRegex } from "./regex_validators_CSYhY6ls.mjs";
// src/pages/apis/products/api-create-product.ts
var api_create_product_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
var errorResponse = (error, status) => {
	return new Response(JSON.stringify({
		success: false,
		error
	}), {
		status,
		headers: { "Content-Type": "application/json" }
	});
};
var POST = async ({ request }) => {
	let formData;
	try {
		formData = await request.formData();
	} catch {
		return errorResponse("Invalid request data.", 400);
	}
	const productItemName = formData.get("product_item_name");
	if (!productItemName?.trim()) return errorResponse("Product must have a name", 400);
	const productItemNameValidationError = validateProductNameRegex(productItemName);
	if (productItemNameValidationError) return errorResponse(productItemNameValidationError, 400);
	const productItemCategory = formData.get("product_category_id");
	if (!productItemCategory?.trim()) return errorResponse("Product must belong to a category", 400);
	const productItemCategoryValidationError = validateProductCategoryRegex(productItemCategory);
	if (productItemCategoryValidationError) return errorResponse(productItemCategoryValidationError, 400);
	const productOpeningStockAmount = formData.get("opening_stock_amount");
	if (!productOpeningStockAmount?.trim()) return errorResponse(`Product opening stock must be at least 0`, 400);
	const productOpeningStockAmountValidationError = validateProductOpeningStockAmountRegex(productOpeningStockAmount);
	if (productOpeningStockAmountValidationError) return errorResponse(productOpeningStockAmountValidationError, 400);
	const productUnitPurchasePrice = formData.get("product_purchase_price");
	if (!productUnitPurchasePrice?.trim()) return errorResponse(`Product must have a minimum purchase price of ${PRODUCT_PURCHASE_PRICE_MIN}`, 400);
	const productUnitPurchasePriceValidationError = validateProductPurchasePriceRegex(productUnitPurchasePrice);
	if (productUnitPurchasePriceValidationError) return errorResponse(productUnitPurchasePriceValidationError, 400);
	const productUnitSalesPrice = formData.get("product_sales_price");
	if (!productUnitSalesPrice?.trim()) return errorResponse(`Product must have a minimum sales price of ${PRODUCT_SALES_PRICE_MIN}`, 400);
	const productUnitSalesPriceValidationError = validateProductSalesPriceRegex(productUnitSalesPrice);
	if (productUnitSalesPriceValidationError) return errorResponse(productUnitSalesPriceValidationError, 400);
	const productImage = formData.get("product_image");
	if (!(productImage instanceof File)) return errorResponse("Product must have a valid image.", 400);
	const imageValidationError = validateImageRegex(productImage);
	if (imageValidationError) return errorResponse(imageValidationError, 400);
	const normalizedProductItemName = productItemName.trim();
	const normalizedProductItemCategory = productItemCategory.trim();
	const normalizedProductOpeningStockAmount = Number(productOpeningStockAmount.trim());
	const normalizedProductItemUnitPurchasePrice = Number(productUnitPurchasePrice.trim());
	const normalizedProductItemUnitSalesPrice = Number(productUnitSalesPrice.trim());
	if ((await pool.query("SELECT id FROM product_categories WHERE id = $1", [normalizedProductItemCategory])).rowCount === 0) return errorResponse("Selected product category does not exist.", 400);
	if ((await pool.query("SELECT id FROM products WHERE product_item_name = $1 AND product_category_id = $2", [normalizedProductItemName, normalizedProductItemCategory])).rows.length > 0) return errorResponse("Product with this name already exists", 409);
	const newProductStockObj = {
		opening_stock: normalizedProductOpeningStockAmount,
		current_stock: normalizedProductOpeningStockAmount,
		minimum_stock: 0,
		product_purchase_price: normalizedProductItemUnitPurchasePrice,
		product_sales_price: normalizedProductItemUnitSalesPrice,
		amount_sold: 0
	};
	const client = await pool.connect();
	let newProductId;
	let productImagePath = null;
	try {
		await client.query("BEGIN");
		productImagePath = await saveProductImage(productImage);
		const newProductObj = {
			product_category_id: normalizedProductItemCategory,
			product_item_image: productImagePath,
			product_item_name: normalizedProductItemName
		};
		const productResult = await client.query(`INSERT INTO products
            (
                product_category_id,
                product_item_image,
                product_item_name
            )
            VALUES($1, $2, $3)
            RETURNING id
            `, [
			newProductObj.product_category_id,
			newProductObj.product_item_image,
			newProductObj.product_item_name
		]);
		if (!productResult.rows[0]?.id) throw new Error("Product ID was not returned after insertion.");
		newProductId = productResult.rows[0].id;
		await client.query(`INSERT INTO stock
            (
                product_id,
                opening_stock,
                current_stock,
                minimum_stock,
                product_purchase_price,
                product_sales_price,
                amount_sold
            )
            VALUES($1, $2, $3, $4, $5, $6, $7)
            `, [
			newProductId,
			newProductStockObj.opening_stock,
			newProductStockObj.current_stock,
			newProductStockObj.minimum_stock,
			newProductStockObj.product_purchase_price,
			newProductStockObj.product_sales_price,
			newProductStockObj.amount_sold
		]);
		await client.query("COMMIT");
	} catch (error) {
		try {
			await client.query("ROLLBACK");
		} catch (rollbackError) {
			console.error("Error rolling back product creation:", rollbackError);
		}
		if (productImagePath) try {
			await deleteProductImage(productImagePath);
		} catch (imageDeleteError) {
			console.error("Error deleting product image:", imageDeleteError);
		}
		console.error("Error creating product:", error);
		return errorResponse("Failed to create product", 500);
	} finally {
		client.release();
	}
	return new Response(JSON.stringify({
		success: true,
		productId: newProductId
	}), {
		status: 201,
		headers: { "Content-Type": "application/json" }
	});
};
// \0virtual:astro:page:src/pages/apis/products/api-create-product@_@ts
var page = () => api_create_product_exports;
export { page };
