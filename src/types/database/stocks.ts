export interface Stock
{
    id: string
    product_id: string
    opening_stock: number
    closing_stock: number
}

export type CreateStock =
    Omit<Stock, "id">