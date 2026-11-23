
import type { Stock } from './types'

// Requests
export type CreateStockRequest =
{
    opening_stock_amount: number
    current_stock_amount: number
    minimum_stock_amount: number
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

export type UpdateCurrentStockAmount = UpdateBase &
{
    current_stock_amount: number
}

export type UpdateMinimumStockAmount = UpdateBase &
{
    minimum_stock_amount: number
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
    & Pick<UpdateCurrentStockAmount, 'current_stock_amount'>
    & Pick<UpdateMinimumStockAmount, 'minimum_stock_amount'>
    & Pick<UpdateProductPurchasePrice, 'product_purchase_price'>
    & Pick<UpdateProductSalesPrice, 'product_sales_price'>

export type UpdateProductPricing = Pick<UpdateStock,
    'product_purchase_price'
    | 'product_sales_price'
>

export type UpdateProductStock = Pick<UpdateStock,
    'opening_stock_amount'
    | 'current_stock_amount'
    | 'minimum_stock_amount'
>

export type UpdateProductStockAndPricing = UpdateProductStock & UpdateProductPricing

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
