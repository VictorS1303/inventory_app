// export interface Product
// {
//     id: string
//     product_category_id: string | null
//     product_item_image: string | null
//     product_item_name: string
// }

// export type CreateProduct =
//     Omit<Product, "id">


// export interface ProductStock
// {
//     id: string
//     product_id: string
//     opening_stock: number
//     closing_stock: number
//     minimum_stock: number
//     unit_purchase_price: number
//     unit_sales_price: number
//     amount_sold: number
// }

// export type ProductWithStock = Product &
// {
//     slug: string
//     product_type: string
//     product_category: string
//     stock: ProductStock
// }

// export type CreateProductStock =
//     Omit<ProductStock, "id" | "product_id">



export interface Product
{
    id: string
    product_category_id: string | null
    product_item_image: string | null
    product_item_name: string
}

export type CreateProduct =
    Omit<Product, "id">


export interface ProductStock
{
    id: string
    product_id: string
    opening_stock: number
    closing_stock: number
    minimum_stock: number
    unit_purchase_price: number
    unit_sales_price: number
    amount_sold: number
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
