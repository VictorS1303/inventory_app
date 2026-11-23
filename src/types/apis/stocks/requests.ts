
import type { Stock } from './types'

// Requests
export type CreateStockRequest =
{
    opening_stock_amount: number
    closing_stock_amount: number
    product_purchase_price: number
    product_sales_price: number
}

type UpdateBase =
{
    id: string
}

export type UpdateOpeningStockAmount = UpdateBase &
{
    opening_stock_amount: number
}

export type UpdateClosingStockAmount = UpdateBase &
{
    closing_stock_amount: number
}

export type UpdateAmountSold = UpdateBase &
{
    amount_sold: number
}

export type UpdateEarnings = UpdateBase &
{
    earnings: number
}

export type UpdateProductPurchasePrice = UpdateBase &
{
    product_purchase_price: number
}

export type UpdateProductSalesPrice = UpdateBase &
{
    product_sales_price: number
}

export type UpdateStock = UpdateOpeningStockAmount
    & Pick<UpdateClosingStockAmount, 'closing_stock_amount'>
    & Pick<UpdateAmountSold, 'amount_sold'>
    & Pick<UpdateProductPurchasePrice, 'product_purchase_price'>
    & Pick<UpdateProductSalesPrice, 'product_sales_price'>


export type UpdateProductPricing = Pick<UpdateStock,
    'product_purchase_price'
    | 'product_sales_price'
>

export type UpdateStockRequest = UpdateStock


export type DeleteStockRequest = UpdateBase


// Responses
export type GetStockResponse =
{
    stocks: Stock[]
}

export type GetStockItemResponse =
{
    stock: Stock
}

export type CreateStockResponse =
{
    stock: Stock
}

export type UpdateStockResponse =
{
    stock: Stock
}

// The stock?: Stock is for optional returning of the deleted stock item
export type DeleteStockResponse =
{
    stock?: Stock

    success: boolean
    message: string
}


export type RegisterSaleRequest =
{
    product_id: string
    quantity_sold: number
}

export type RegisterSaleResponse =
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