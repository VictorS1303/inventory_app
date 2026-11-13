import type { DashboardOverviewCard, UserOverviewCard } from '@/types/ui/cards/cards'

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

export type UserOverviewCardsContainer = BaseContainer &
{
    image_src: string
    href: string
    cards: UserOverviewCard[]
}