import type { DashboardOverviewCard } from '@/types/ui/cards/cards'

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