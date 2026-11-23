
export type Stock =
{
    id: string
    opening_stock_amount: number
    current_stock_amount: number
    minimum_stock_amount: number
    amount_sold: number
    earnings: number
    product_purchase_price: number
    product_sales_price: number
}


export type Stocks = Stock[]
