import type { ProductOverviewCardActionButton } from "../buttons/buttons"

export type BaseCard =
{
    className?: string
    id?: string
}

// For the cards on the user's single view page
export type DashboardOverviewCard = BaseCard &
{
    icon?: string
    dashboard_item: string
    href?: string
}

// For the products' overview page
export type ProductOverviewCard = BaseCard &
{
    image_src: string
    product_name: string
    product_type: string
    slug: string
    buttons: ProductOverviewCardActionButton[]
}

// For the cards on the product's single view page
export type ProductSingleViewCard = BaseCard &
{
    opening_stock_amount: number
    closing_stock_amount: number
    amount_sold: number
    earnings: number
    unit_purchase_price: number
    unit_sales_price: number
}

// For the users' overview page
export type UserOverviewCard = BaseCard &
{
    image_src: string
    name: string
    position: string
    slug: string
}

// For the cards on the user's single view page
export type UserSingleViewCard = BaseCard &
{
    icon?: string
    information: string | number
}