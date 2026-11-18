import { pool } from "@/lib/database"
import type { Product, ProductWithStock } from '@/types/database/products'
import { slugConverter } from '@/lib/utils/converters/slug_converter'
import type { ProductCategory } from "../product_categories"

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
                stock.closing_stock,
                stock.minimum_stock,
                stock.unit_purchase_price,
                stock.unit_sales_price,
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
            product_type: row.product_category,

            stock: row.stock_id ? {
                id: row.stock_id,
                product_id: row.id,
                opening_stock: row.opening_stock,
                closing_stock: row.closing_stock,
                minimum_stock: row.minimum_stock,
                unit_purchase_price: Number(row.unit_purchase_price),
                unit_sales_price: Number(row.unit_sales_price),
                amount_sold: row.amount_sold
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