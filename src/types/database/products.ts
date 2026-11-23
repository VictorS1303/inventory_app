
export interface Product
{
    id: string
    product_category_id: string | null
    product_item_image: string | null
    product_item_name: string
}

export type CreateProduct =
    Omit<Product, "id">

export type UpdateProduct =
    Omit<Product, "id">


export interface ProductStock
{
    id: string
    product_id: string
    opening_stock: number
    current_stock: number
    minimum_stock: number
    product_purchase_price: number
    product_sales_price: number
    amount_sold: number
    earnings: number
}

export type ProductWithStock = Product &
{
    slug: string
    // product_type: string
    product_category: string | null
    stock: ProductStock | null
}

export type CreateProductStock =
    Omit<ProductStock, "id" | "product_id">
