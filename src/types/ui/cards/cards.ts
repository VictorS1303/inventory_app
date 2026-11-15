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
    product_item_image: string | null
    product_item_name: string | null
    product_type: string
    product_category: string
    category: string
    slug: string
    buttons: ProductOverviewCardActionButton[]
}


// For the cards on the product's single view page
export type ProductStockOverviewCard = BaseCard &
{
    stock_card_title: string
    value: number
}

// For the users' overview page
export type UserOverviewCard = BaseCard &
{
    image_src: string
    name: string
    position: string
    category?: string
    slug: string
}

export type UserSingleViewOverviewCard = BaseCard &
{
    information: string
}

// For the cards on the user's single view page
export type UserSingleViewCard = BaseCard &
{
    icon?: string
    information: string | number
}