
import type { ProductStock } from '@/types/database/products.ts'

export type ProductStockCardConfig =
{
    id: keyof ProductStock | 'earnings'
    stock_card_title: string
    value: number | string
}

export const productStockCards: ProductStockCardConfig[] = [
    {
        id: 'opening_stock',
        stock_card_title: 'Opening stock',
        value: '100',
    },
    {
        id: 'current_stock',
        stock_card_title: 'Current stock',
        value: '100',
    },
    {
        id: 'minimum_stock',
        stock_card_title: 'Minimum stock',
        value: '100',
    },
    {
        id: 'product_purchase_price',
        stock_card_title: 'Product purchase price',
        value: '100',
    },
    {
        id: 'product_sales_price',
        stock_card_title: 'Product sales price',
        value: '100',
    },
    {
        id: 'amount_sold',
        stock_card_title: 'Amount sold',
        value: '100',
    },
    {
        id: 'earnings',
        stock_card_title: 'Earnings',
        value: '100',
    },
]
