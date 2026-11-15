export interface Product
{
    id: string
    product_category_id: string | null
    product_item_image: string | null
    product_item_name: string | null
}

export interface ProductStock
{
    current_stock: number
    opening_stock: number
    minimum_stock: number
    unit_purchase_price: number
    unit_sales_price: number
    amount_sold: number
    earnings: number
}

export type ProductWithStock = Product &
{
    slug: string
    product_type: string
    product_category: string
    stock: ProductStock
}

export type CreateProduct =
    Omit<Product, "id">