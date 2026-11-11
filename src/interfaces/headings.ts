import type { ComponentSize } from "@/lib/utils/sizes"

export type HeadingTag =
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6"

export type HeadingVariant = "heading_primary"

export interface HeadingProps
{
    as?: HeadingTag
    size?: ComponentSize
    variant?: HeadingVariant
    class?: string
    id?: string
}