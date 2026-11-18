import type { DashboardOverviewCard, UserOverviewCard, ProductOverviewCard, ProductStockOverviewCard, UserSingleViewOverviewCard } from '@/types/ui/cards/cards'
import type { ProductOverviewCardActionButton } from '@/types/ui/buttons/buttons'
import type { ProductCategory } from '@/types/database/product_categories'

export type BaseContainer =
{
    class: string
    id?: string
}

export type DashboardOverviewCardsContainer = BaseContainer &
{
    href: string
    cards: DashboardOverviewCard[]
}

export type UsersOverviewCardsContainer = BaseContainer &
{
    image_src: string
    href: string
    cards: UserOverviewCard[]
}

export type UserSingleViewOverviewCardsContainer = BaseContainer &
{
    topic: string
    information: string
    cards: UserSingleViewOverviewCard[]
}

export type ProductsOverviewCardsContainer = BaseContainer &
{
    class?: string
    id?: string
    cards: ProductCategory[]
}

export type ProductTypeOverviewCardsContainer = BaseContainer &
{   
    product_item_image: string
    product_item_name: string
    href: string
    category: string
    cards: ProductOverviewCard[]
}

export type ProductStockOverviewCardsContainer = BaseContainer &
{
    href: string
    cards: ProductStockOverviewCard[]
}

export type ProductOverviewCardActionButtonsContainer = BaseContainer &
{
    category_name: string
    buttons: ProductOverviewCardActionButton[]
}

