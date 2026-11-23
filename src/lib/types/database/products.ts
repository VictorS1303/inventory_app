
export interface Product
{
    id: string
    product_category_id: string | null
    product_item_image: string | null
    product_item_name: string
}

export interface ProductWithPricing extends Product
{
    product_purchase_price: number
    product_sales_price: number
}

export type CreateProduct =
    Omit<Product, "id">

export type UpdateProduct =
    Omit<Product, "id">
