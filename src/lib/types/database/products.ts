export interface Product
{
    id: string
    product_category_id: string | null
    product_item_image: string | null
    product_item_name: string
}

export type CreateProduct =
    Omit<Product, "id">