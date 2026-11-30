import { t as pool } from "./database_g-OfOdBw.mjs";
import { n as slugifyUserName, t as slugConverter } from "./slug_converter_Trd-z775.mjs";
// src/lib/utils/calculators/earnings_calculator.ts
var calculateEarnings = ({ productPurchasePrice, productSalesPrice, amountSold }) => {
	return (productSalesPrice - productPurchasePrice) * amountSold;
};
// src/types/database/queries/queries.ts
var getProducts = async () => {
	return (await pool.query(`
            SELECT
                product.id,
                product.product_category_id,
                product.product_item_image,
                product.product_item_name,
                product_category.product_category_name AS product_category,
                stock.id AS stock_id,
                stock.opening_stock,
                stock.current_stock,
                stock.minimum_stock,
                stock.product_purchase_price,
                stock.product_sales_price,
                stock.amount_sold

            FROM products product
            LEFT JOIN product_categories product_category
                ON product.product_category_id = product_category.id
            LEFT JOIN stock stock
                ON product.id = stock.product_id
        `)).rows.map((row) => {
		return {
			id: row.id,
			product_category_id: row.product_category_id,
			product_item_image: row.product_item_image,
			product_item_name: row.product_item_name,
			slug: slugConverter(row.product_item_name),
			product_category: row.product_category,
			stock: row.stock_id ? {
				id: row.stock_id,
				product_id: row.id,
				opening_stock: row.opening_stock,
				current_stock: row.current_stock,
				minimum_stock: row.minimum_stock,
				product_purchase_price: Number(row.product_purchase_price),
				product_sales_price: Number(row.product_sales_price),
				amount_sold: row.amount_sold,
				earnings: calculateEarnings({
					productPurchasePrice: Number(row.product_purchase_price),
					productSalesPrice: Number(row.product_sales_price),
					amountSold: Number(row.amount_sold)
				})
			} : null
		};
	});
};
var getProductCategories = async () => {
	return (await pool.query(`
            SELECT *
            FROM product_categories
            ORDER BY product_category_name ASC
        `)).rows;
};
var updateProductById = async (client, id, productData, productStockAndPricing) => {
	try {
		await client.query("BEGIN");
		const fieldsToBeUpdated = Object.keys(productData);
		const fieldsToBeUpdatedValues = Object.values(productData);
		const setClause = fieldsToBeUpdated.map((fieldToBeUpdated, index) => {
			return `"${fieldToBeUpdated}" = $${index + 1}`;
		}).join(", ");
		if ((await client.query(`
                UPDATE products
                SET ${setClause}
                WHERE id = $${fieldsToBeUpdated.length + 1}
                RETURNING *
            `, [...fieldsToBeUpdatedValues, id])).rows.length === 0) {
			await client.query("ROLLBACK");
			return null;
		}
		if ((await client.query(`
                UPDATE stock
                SET
                    opening_stock = $1,
                    current_stock = $2,
                    minimum_stock = $3,
                    product_purchase_price = $4,
                    product_sales_price = $5,
                    updated_at = CURRENT_TIMESTAMP
                WHERE product_id = $6
                RETURNING *
            `, [
			productStockAndPricing.opening_stock_amount,
			productStockAndPricing.current_stock_amount,
			productStockAndPricing.minimum_stock_amount,
			productStockAndPricing.product_purchase_price,
			productStockAndPricing.product_sales_price,
			id
		])).rows.length === 0) throw new Error("Stock record not found for product");
		const updatedProduct = (await client.query(`
                SELECT
                    products.*,
                    stock.id AS stock_id,
                    stock.opening_stock,
                    stock.current_stock,
                    stock.minimum_stock,
                    stock.product_purchase_price,
                    stock.product_sales_price,
                    stock.amount_sold
                FROM products
                INNER JOIN stock
                    ON stock.product_id = products.id
                WHERE products.id = $1
            `, [id])).rows[0] ?? null;
		await client.query("COMMIT");
		if (!updatedProduct) return null;
		return {
			...updatedProduct,
			product_purchase_price: Number(updatedProduct.product_purchase_price),
			product_sales_price: Number(updatedProduct.product_sales_price),
			earnings: calculateEarnings({
				productPurchasePrice: Number(updatedProduct.product_purchase_price),
				productSalesPrice: Number(updatedProduct.product_sales_price),
				amountSold: Number(updatedProduct.amount_sold)
			})
		};
	} catch (error) {
		try {
			await client.query("ROLLBACK");
		} catch (rollbackError) {
			console.error("Failed to rollback product update:", rollbackError);
		}
		throw error;
	}
};
var deleteProductById = async (client, productId) => {
	await client.query("DELETE FROM stock WHERE product_id = $1", [productId]);
	return (await client.query(`
         DELETE from products
         WHERE id = $1
         RETURNING *
        `, [productId])).rows[0] ?? null;
};
var registerSale = async (client, productId, quantitySold) => {
	const result = await client.query(`
            UPDATE stock
            SET
                current_stock = current_stock - $1,
                amount_sold = amount_sold + $1,
                updated_at = CURRENT_TIMESTAMP
            WHERE product_id = $2
                AND current_stock >= $1
            RETURNING *
        `, [quantitySold, productId]);
	if (result.rows.length === 0) return null;
	const updatedStock = result.rows[0];
	return {
		id: updatedStock.id,
		product_id: updatedStock.product_id,
		opening_stock: updatedStock.opening_stock,
		current_stock: updatedStock.current_stock,
		minimum_stock: updatedStock.minimum_stock,
		product_purchase_price: Number(updatedStock.product_purchase_price),
		product_sales_price: Number(updatedStock.product_sales_price),
		amount_sold: updatedStock.amount_sold,
		earnings: calculateEarnings({
			productPurchasePrice: Number(updatedStock.product_purchase_price),
			productSalesPrice: Number(updatedStock.product_sales_price),
			amountSold: Number(updatedStock.amount_sold)
		})
	};
};
var checkIfUserExists = async (userName, userEmail) => {
	return (await pool.query(`
            SELECT EXISTS
            (
                SELECT 1
                FROM users
                WHERE user_name = $1
                OR ($2::VARCHAR IS NOT NULL AND email = $2)
            ) AS user_exists
        `, [userName, userEmail])).rows[0].user_exists;
};
var loginUser = async (userLoginInput) => {
	return (await pool.query(`
            SELECT id, user_name, email, password_hash
            FROM users        
            WHERE LOWER(user_name) = LOWER($1)
                OR LOWER(email) = LOWER($1)
            LIMIT 1
        `, [userLoginInput?.trim()])).rows[0] ?? null;
};
var setSessionExpiration = async (userId, sessionTokenHash, sessionExpiration) => {
	return (await pool.query(`
            INSERT INTO user_sessions
            (
                user_id,
                session_token_hash,
                expires_at
            )
            VALUES ($1, $2, $3)
            RETURNING id
        `, [
		userId,
		sessionTokenHash,
		sessionExpiration
	])).rows[0] ?? null;
};
var validateSessionResult = async (hashedSessionToken) => {
	return (await pool.query(`
            SELECT
                u.id,
                u.user_name,
                u.phone_number,
                u.email,
                u.created_at,
                u.profile_image
            FROM user_sessions us
            INNER JOIN users u
                ON us.user_id = u.id
            WHERE us.session_token_hash = $1
                AND us.expires_at > CURRENT_TIMESTAMP
            LIMIT 1
        `, [hashedSessionToken])).rows[0] ?? null;
};
var getAllUsers = async () => {
	return (await pool.query(`
            SELECT
                id,
                user_name AS username,
                phone_number,
                email,
                created_at,
                profile_image AS image_src
            FROM users
            ORDER BY created_at DESC
        `)).rows.map((user) => ({
		...user,
		slug: slugifyUserName(user.username)
	}));
};
var getSingleUserBySlug = async (slug) => {
	const user = (await pool.query(`
            SELECT
                id,
                user_name AS username,
                phone_number,
                email,
                created_at,
                profile_image AS image_src
            FROM users
            WHERE regexp_replace(
                lower(trim(user_name)),
                '[[:space:]]+',
                '-',
                'g'
            ) = $1
            LIMIT 1
        `, [slug])).rows[0] ?? null;
	if (!user) return null;
	return {
		...user,
		slug: slugifyUserName(user.username)
	};
};
var getSingleUserById = async (id) => {
	return (await pool.query("SELECT * FROM users WHERE id = $1", [id])).rows[0] ?? null;
};
var getActiveUserSession = async (hashedSessionToken) => {
	return (await pool.query("SELECT session_token_hash FROM user_sessions WHERE session_token_hash = $1", [hashedSessionToken])).rows[0] ?? null;
};
var deleteActiveUserSession = async (hashedCookie) => {
	await pool.query("DELETE FROM user_sessions WHERE session_token_hash = $1", [hashedCookie]);
};
var getCurrentPasswordHash = async (userId) => {
	return (await pool.query("SELECT password_hash FROM users WHERE id = $1", [userId])).rows[0].password_hash ?? null;
};
var updateUserPasswordHash = async (passwordHash, id) => {
	return (await pool.query(`
            UPDATE users
            SET password_hash = $1
            WHERE id = $2
            RETURNING password_hash
        `, [passwordHash, id])).rows[0].password_hash ?? null;
};
var getCurrentUserName = async (id) => {
	return (await pool.query("SELECT user_name FROM users WHERE id = $1", [id])).rows[0]?.user_name ?? null;
};
var checkUserNameExistense = async (newUserName, id) => {
	return (await pool.query("SELECT user_name FROM users WHERE user_name = $1 AND id != $2", [newUserName, id])).rows.length > 0;
};
var updateUserNameById = async (newUserName, id) => {
	return (await pool.query("UPDATE users SET user_name = $1 WHERE id = $2 RETURNING user_name", [newUserName, id])).rows[0]?.user_name ?? null;
};
var checkEmailExistense = async (currentEmail, id) => {
	return (await pool.query("SELECT email FROM users WHERE email = $1 AND id != $2", [currentEmail, id])).rows[0]?.email ?? null;
};
var updateUserEmailById = async (newUserEmail, id) => {
	return (await pool.query("UPDATE users SET email = $1 WHERE id = $2 RETURNING email", [newUserEmail, id])).rows[0]?.email ?? null;
};
var deleteSingleUserById = async (id) => {
	return (await pool.query("DELETE FROM users WHERE id = $1 RETURNING *", [id])).rows[0] ?? null;
};
export { validateSessionResult as S, setSessionExpiration as _, deleteProductById as a, updateUserNameById as b, getAllUsers as c, getProductCategories as d, getProducts as f, registerSale as g, loginUser as h, deleteActiveUserSession as i, getCurrentPasswordHash as l, getSingleUserBySlug as m, checkIfUserExists as n, deleteSingleUserById as o, getSingleUserById as p, checkUserNameExistense as r, getActiveUserSession as s, checkEmailExistense as t, getCurrentUserName as u, updateProductById as v, updateUserPasswordHash as x, updateUserEmailById as y };
