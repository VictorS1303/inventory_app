export interface ProductCategory
{
    id: string
    product_category_name: string
    product_category_image: string | null
}

export type CreateProductCategory =
    Omit<ProductCategory, "id">