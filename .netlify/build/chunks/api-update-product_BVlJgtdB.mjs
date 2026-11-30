import { t as __exportAll } from "./rolldown-runtime_782esTHO.mjs";
import { t as pool } from "./database_g-OfOdBw.mjs";
import { v as updateProductById } from "./queries_rQzUYpaZ.mjs";
import { n as saveProductImage, t as deleteProductImage } from "./product_image_storage_CnTQYQvH.mjs";
import { a as validateProductCurrentStockAmountRegex, c as validateProductOpeningStockAmountRegex, i as validateProductCategoryRegex, l as validateProductPurchasePriceRegex, n as PRODUCT_SALES_PRICE_MIN, o as validateProductMinimumStockAmountRegex, r as validateImageRegex, s as validateProductNameRegex, t as PRODUCT_PURCHASE_PRICE_MIN, u as validateProductSalesPriceRegex } from "./regex_validators_CSYhY6ls.mjs";
// src/pages/apis/products/api-update-product.ts
var api_update_product_exports = /* @__PURE__ */ __exportAll({ PATCH: () => PATCH });
var errorResponse = (error, status) => {
	return new Response(JSON.stringify({
		success: false,
		error
	}), {
		status,
		headers: { "Content-Type": "application/json" }
	});
};
var PATCH = async ({ request }) => {
	let client;
	let newProductImagePath = null;
	try {
		client = await pool.connect();
		const formData = await request.formData();
		const productId = formData.get("product_id");
		if (typeof productId !== "string" || productId.trim() === "") return errorResponse("Product ID is missing or invalid", 400);
		const productToBeUpdated = await client.query("SELECT * FROM products WHERE id = $1", [productId]);
		if (productToBeUpdated.rows.length === 0) return errorResponse("There is no product to be updated", 404);
		const existingProduct = productToBeUpdated.rows[0];
		const productItemName = formData.get("product_item_name");
		if (typeof productItemName !== "string" || !productItemName.trim()) return errorResponse("Product name is required", 400);
		const productItemNameValidationError = validateProductNameRegex(productItemName);
		if (productItemNameValidationError) return errorResponse(productItemNameValidationError, 400);
		const productPurchasePrice = formData.get("product_purchase_price");
		if (typeof productPurchasePrice !== "string" || !productPurchasePrice.trim()) return errorResponse(`Product must have a minimum purchase price of ${PRODUCT_PURCHASE_PRICE_MIN}`, 400);
		const productPurchasePriceValidationError = validateProductPurchasePriceRegex(productPurchasePrice);
		if (productPurchasePriceValidationError) return errorResponse(productPurchasePriceValidationError, 400);
		const productSalesPrice = formData.get("product_sales_price");
		if (typeof productSalesPrice !== "string" || !productSalesPrice.trim()) return errorResponse(`Product must have a minimum sales price of ${PRODUCT_SALES_PRICE_MIN}`, 400);
		const productSalesPriceValidationError = validateProductSalesPriceRegex(productSalesPrice);
		if (productSalesPriceValidationError) return errorResponse(productSalesPriceValidationError, 400);
		const productImage = formData.get("product_image");
		if (productImage !== null && !(productImage instanceof File)) return errorResponse("Product image is invalid", 400);
		const newProductImage = productImage instanceof File && productImage.size > 0 ? productImage : null;
		if (newProductImage) {
			const imageValidationError = validateImageRegex(newProductImage);
			if (imageValidationError) return errorResponse(imageValidationError, 400);
		}
		const minimumStockAmount = formData.get("minimum_stock_amount");
		const minimumStockAmountValidationError = validateProductMinimumStockAmountRegex(minimumStockAmount ?? "");
		if (minimumStockAmountValidationError) return errorResponse(minimumStockAmountValidationError, 400);
		const openingStockAmount = formData.get("opening_stock_amount");
		const openingStockAmountValidationError = validateProductOpeningStockAmountRegex(openingStockAmount ?? "");
		if (openingStockAmountValidationError) return errorResponse(openingStockAmountValidationError, 400);
		const currentStockAmount = formData.get("current_stock_amount");
		const currentStockAmountValidationError = validateProductCurrentStockAmountRegex(currentStockAmount ?? "");
		if (currentStockAmountValidationError) return errorResponse(currentStockAmountValidationError, 400);
		const productItemCategory = existingProduct.product_category_id;
		if (productItemCategory === null) return errorResponse("Product must belong to a category", 400);
		const productItemCategoryError = validateProductCategoryRegex(productItemCategory);
		if (productItemCategoryError) return errorResponse(productItemCategoryError, 400);
		if ((await client.query("SELECT id FROM product_categories WHERE id = $1", [productItemCategory])).rows.length === 0) return errorResponse("Product category does not exist", 400);
		if (newProductImage) newProductImagePath = await saveProductImage(newProductImage);
		const productData = {
			product_category_id: productItemCategory,
			product_item_image: newProductImagePath ?? existingProduct.product_item_image,
			product_item_name: productItemName.trim()
		};
		const productStockAndPricing = {
			opening_stock_amount: Number(openingStockAmount),
			current_stock_amount: Number(currentStockAmount),
			minimum_stock_amount: Number(minimumStockAmount),
			product_purchase_price: Number(productPurchasePrice),
			product_sales_price: Number(productSalesPrice)
		};
		const updatedProduct = await updateProductById(client, productId, productData, productStockAndPricing);
		if (!updatedProduct) {
			if (newProductImagePath) try {
				await deleteProductImage(newProductImagePath);
			} catch (imageDeleteError) {
				console.error("Error deleting new product image:", imageDeleteError);
			}
			return errorResponse("Failed to update product", 500);
		}
		if (newProductImagePath && existingProduct.product_item_image) try {
			await deleteProductImage(existingProduct.product_item_image);
		} catch (imageDeleteError) {
			console.error("Error deleting old product image:", imageDeleteError);
		}
		return new Response(JSON.stringify({
			success: true,
			product: updatedProduct
		}), {
			status: 200,
			headers: { "Content-Type": "application/json" }
		});
	} catch (error) {
		if (newProductImagePath) try {
			await deleteProductImage(newProductImagePath);
		} catch (imageDeleteError) {
			console.error("Error deleting new product image:", imageDeleteError);
		}
		console.error("Failed to edit product:", error);
		return errorResponse("Failed to edit product", 500);
	} finally {
		client?.release();
	}
};
// \0virtual:astro:page:src/pages/apis/products/api-update-product@_@ts
var page = () => api_update_product_exports;
export { page };
