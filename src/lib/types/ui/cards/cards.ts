// import { ProductOverviewCardActionButton } from '../buttons/buttons'

export type BaseCard =
{
    className?: string
    id?: string
}

export type DashboardOverviewCard = BaseCard &
{
    icon?: string
    information: string
}

// For the products' overview page
// export type ProductOverviewCard = BaseCard &
// {
//     image_src: string
//     product_name: string
//     product_type: string
//     buttons: ProductOverviewCardActionButton[]
// }

// For the cards on the product's single view page
export type ProductSingleViewCard = BaseCard &
{
    product_purchase_price: number
    product_sales_price: number
    opening_stock_amount: number
    current_stock_amount: number
    amount_sold: number
    earnings: number
    product_purchase_price: number
    product_sales_price: number
}


// For the users' overview page
export type UserProfileCard = BaseCard &
{
    image: string
    name: string
    position: string
}

// For the cards on the user's single view page
export type UserSingleViewCard = BaseCard &
{
    icon?: string
    information: string | number
}