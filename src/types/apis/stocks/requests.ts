import type { Stock } from './types'

// Requests
export type CreateStockRequest =
{
    opening_stock_amount: number
    closing_stock_amount: number
    unit_purchase_price: number
    unit_sales_price: number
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

export type UpdateUnitPurchasePrice = UpdateBase &
{
    unit_purchase_price: number
}

export type UpdateUnitSalesPrice = UpdateBase &
{
    unit_sales_price: number
}

export type UpdateStock = UpdateOpeningStockAmount
    & Pick<UpdateClosingStockAmount, 'closing_stock_amount'>
    & Pick<UpdateAmountSold, 'amount_sold'>
    & Pick<UpdateUnitPurchasePrice, 'unit_purchase_price'>
    & Pick<UpdateUnitSalesPrice, 'unit_sales_price'>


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