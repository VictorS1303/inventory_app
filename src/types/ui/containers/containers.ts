import type { DashboardOverviewCard, UserOverviewCard, ProductOverviewCard } from '@/types/ui/cards/cards'
import type { ProductOverviewCardActionButton } from '@/types/ui/buttons/buttons'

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

export type ProductsOverviewCardsContainer = BaseContainer &
{
    image_src: string
    href: string
    cards: ProductOverviewCard[]
}

export type ProductOverviewCardActionButtonsContainer = BaseContainer &
{
    buttons: ProductOverviewCardActionButton[]
}