
import { pool } from "@/lib/database"
import type { Product, ProductWithStock, UpdateProduct } from '@/types/database/products'
import { slugConverter } from '@/lib/utils/converters/slug_converter'
import type { ProductCategory } from "../product_categories"
import type { ProductWithPricing } from "@/lib/types/database/products"
import type { UpdateProductStockAndPricing } from "@/lib/types/apis/stocks/requests"
import type { PoolClient } from 'pg'
import { calculateEarnings } from '@/lib/utils/calculators/earnings_calculator'
import type { RegisterSaleResponse } from "@/types/apis/stocks/requests"
import type { User } from "@/types/apis/users/types"
import type { CreateUser } from "../users"
import { slugifyUserName } from "@/lib/utils/converters/slug_converter"

// PRODUCTS //
export const getProducts = async (): Promise<ProductWithStock[]> =>
{
    const productsResult = await pool.query(
        `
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
        `
    )

    // Map products
    const products: ProductWithStock[] = productsResult.rows.map((row) =>
    {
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
                    amountSold: Number(row.amount_sold),
                })
            } : null
        }
    })

    return products
}

export const getSingleProductById = async (id: string): Promise<Product | null> =>
{
    const singleProductResult = await pool.query(
        'SELECT * FROM products WHERE id = $1',
        [id]
    )

    return singleProductResult.rows[0] ?? null
}

export const getProductCategories = async (): Promise<ProductCategory[]> =>
{
    const categoriesResult = await pool.query<ProductCategory>(
        `
            SELECT *
            FROM product_categories
            ORDER BY product_category_name ASC
        `
    )

    return categoriesResult.rows
}

export const updateProductById = async(
    client: PoolClient,
    id: string,
    productData: UpdateProduct,
    productStockAndPricing: UpdateProductStockAndPricing
): Promise<ProductWithPricing | null> =>
{
    try
    {
        await client.query('BEGIN')

        // UPDATE PRODUCT DATA //
        const fieldsToBeUpdated = Object.keys(productData)

        const fieldsToBeUpdatedValues = Object.values(productData)

        const setClause = fieldsToBeUpdated.map((fieldToBeUpdated, index) =>
        {
            return `"${fieldToBeUpdated}" = $${index + 1}`
        })
        .join(', ')

        const singleProductResult = await client.query(
            `
                UPDATE products
                SET ${setClause}
                WHERE id = $${fieldsToBeUpdated.length + 1}
                RETURNING *
            `,
            [...fieldsToBeUpdatedValues, id]
        )

        if(singleProductResult.rows.length === 0)
        {
            await client.query('ROLLBACK')
            return null
        }

        // UPDATE PRODUCT STOCK AND PRICING //
        const updatedStockResult = await client.query(
            `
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
            `,
            [
                productStockAndPricing.opening_stock_amount,
                productStockAndPricing.current_stock_amount,
                productStockAndPricing.minimum_stock_amount,
                productStockAndPricing.product_purchase_price,
                productStockAndPricing.product_sales_price,
                id
            ]
        )

        if(updatedStockResult.rows.length === 0)
        {
            throw new Error('Stock record not found for product')
        }

        // GET UPDATED PRODUCT WITH PRICING //
        const updatedProductResult = await client.query(
            `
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
            `,
            [id]
        )

        const updatedProduct = updatedProductResult.rows[0] ?? null

        await client.query('COMMIT')

        if(!updatedProduct)
        {
            return null
        }

        return {
            ...updatedProduct,
            product_purchase_price: Number(updatedProduct.product_purchase_price),
            product_sales_price: Number(updatedProduct.product_sales_price),
            earnings: calculateEarnings({
                productPurchasePrice: Number(updatedProduct.product_purchase_price),
                productSalesPrice: Number(updatedProduct.product_sales_price),
                amountSold: Number(updatedProduct.amount_sold),
            })
        }
    }
    catch (error)
    {
        try
        {
            await client.query('ROLLBACK')
        }
        catch (rollbackError)
        {
            console.error('Failed to rollback product update:', rollbackError)
        }

        throw error
    }
}

export const deleteProductById = async (
    client: PoolClient,
    productId: string
) =>
{
    await client.query(
        'DELETE FROM stock WHERE product_id = $1',
        [productId]
    )

    const deleteResult = await client.query(
        `
         DELETE from products
         WHERE id = $1
         RETURNING *
        `,
        [productId]
    )

    return deleteResult.rows[0] ?? null
}

export const registerSale = async (
    client: PoolClient,
    productId: string,
    quantitySold: number
): Promise<RegisterSaleResponse | null> =>
{
    const result = await client.query(
        `
            UPDATE stock
            SET
                current_stock = current_stock - $1,
                amount_sold = amount_sold + $1,
                updated_at = CURRENT_TIMESTAMP
            WHERE product_id = $2
                AND current_stock >= $1
            RETURNING *
        `,
        [
            quantitySold,
            productId
        ]
    )

    if (result.rows.length === 0)
    {
        return null
    }

    const updatedStock = result.rows[0]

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
            amountSold: Number(updatedStock.amount_sold),
        })
    }
}

// USERS //
export const checkIfUserExists = async (
    userName: string,
    userEmail: string | null
): Promise<boolean> =>
{
    const result = await pool.query(
        `
            SELECT EXISTS
            (
                SELECT 1
                FROM users
                WHERE user_name = $1
                OR ($2::VARCHAR IS NOT NULL AND email = $2)
            ) AS user_exists
        `,
        [userName, userEmail]
    )

    return result.rows[0].user_exists
}

export const createUser = async (
     newUser: CreateUser,
): Promise<User | null> =>
{
    const result = await pool.query(
        `
            INSERT INTO users
            (
                user_name,
                phone_number,
                email,
                password_hash
            )
            VALUES ($1, $2, $3, $4)

            RETURNING
                id,
                user_name,
                phone_number,
                email,
                password_hash,
                created_at
        `,
        [
            newUser.user_name,
            newUser.phone_number,
            newUser.email,
            newUser.password_hash,
        ]
    )

    return result.rows[0] ?? null
}

export const loginUser = async (
    userLoginInput: string
) =>
{
    const result = await pool.query(
        `
            SELECT id, user_name, email, password_hash
            FROM users        
            WHERE LOWER(user_name) = LOWER($1)
                OR LOWER(email) = LOWER($1)
            LIMIT 1
        `,
        [userLoginInput?.trim()]
    )

    return result.rows[0] ?? null
}

export const setSessionExpiration = async (
    userId: string,
    sessionTokenHash: string,
    sessionExpiration: Date
) =>
{
    const result = await pool.query(
        `
            INSERT INTO user_sessions
            (
                user_id,
                session_token_hash,
                expires_at
            )
            VALUES ($1, $2, $3)
            RETURNING id
        `,
        [
            userId,
            sessionTokenHash,
            sessionExpiration
        ]
    )

    return result.rows[0] ?? null
}

export const validateSessionResult = async (
    hashedSessionToken: string
) =>
{
    const result = await pool.query(
        `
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
        `,
        [hashedSessionToken]
    )

    return result.rows[0] ?? null
}

export const getAllUsers = async () =>
{
    const result = await pool.query(
        `
            SELECT
                id,
                user_name AS username,
                phone_number,
                email,
                created_at,
                profile_image AS image_src
            FROM users
            ORDER BY created_at DESC
        `
    )

    return result.rows.map((user) => ({
        ...user,
        slug: slugifyUserName(user.username)
    }))
}

export const getSingleUserBySlug = async (
    slug: string
) =>
{
    const singleUserResult = await pool.query(
        `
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
        `,
        [slug]
    )

    const user = singleUserResult.rows[0] ?? null

    if(!user)
    {
        return null
    }

    return {
        ...user,
        slug: slugifyUserName(user.username)
    }
}

export const getSingleUserById = async (
    id: string
) =>
{
    const result = await pool.query(
        'SELECT * FROM users WHERE id = $1',
        [id]
    )

    return result.rows[0] ?? null
}


// AUTH //
export const getActiveUserSession = async (
    hashedSessionToken: string
) =>
{
    const userSession = await pool.query(
        'SELECT session_token_hash FROM user_sessions WHERE session_token_hash = $1',
        [hashedSessionToken]
    )

    return userSession.rows[0] ?? null
}

export const deleteActiveUserSession = async (
    hashedCookie: string
) =>
{
    await pool.query(
        'DELETE FROM user_sessions WHERE session_token_hash = $1',
        [hashedCookie]
    )
}

export const getCurrentPasswordHash = async (
    userId: string
) =>
{
    const result = await pool.query(
        'SELECT password_hash FROM users WHERE id = $1',
        [userId]
    )

    return result.rows[0].password_hash ?? null
}

export const updateUserPasswordHash = async (
    passwordHash: string,
    id: string
) =>
{
    const result = await pool.query(
        `
            UPDATE users
            SET password_hash = $1
            WHERE id = $2
            RETURNING password_hash
        `,
        [passwordHash, id]
    )

    return result.rows[0].password_hash ?? null
}

export const getCurrentUserName = async (
    id: string
) =>
{
    const result = await pool.query(
        'SELECT user_name FROM users WHERE id = $1',
        [id]
    )

    return result.rows[0]?.user_name ?? null
}

export const checkUserNameExistense = async (
    newUserName: string,
    id: string
) =>
{
    const result = await pool.query(
        'SELECT user_name FROM users WHERE user_name = $1 AND id != $2',
        [newUserName, id]
    )

    return result.rows.length > 0
}

export const updateUserNameById = async (
    newUserName: string,
    id: string
) =>
{
    const result = await pool.query(
        'UPDATE users SET user_name = $1 WHERE id = $2 RETURNING user_name',
        [newUserName, id]
    )

    return result.rows[0]?.user_name ?? null
}

export const checkEmailExistense = async (
    currentEmail: string,
    id: string
) =>
{
    const result = await pool.query(
        'SELECT email FROM users WHERE email = $1 AND id != $2',
        [currentEmail, id]
    )

    return result.rows[0]?.email ?? null
}

export const updateUserEmailById = async (
    newUserEmail: string,
    id: string
) =>
{
    const result = await pool.query(
        'UPDATE users SET email = $1 WHERE id = $2 RETURNING email',
        [newUserEmail, id]
    )

    return result.rows[0]?.email ?? null
}

export const deleteSingleUserById = async (
    id: string
) =>
{
    const result = await pool.query(
        'DELETE FROM users WHERE id = $1 RETURNING *',
        [id]
    )

    return result.rows[0] ?? null    
}