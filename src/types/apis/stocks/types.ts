export type Stock =
{
    id: string
    opening_stock_amount: number
    closing_stock_amount: number
    amount_sold: number
    earnings: number
    unit_purchase_price: number
    unit_sales_price: number
}


export type Stocks = Stock[]