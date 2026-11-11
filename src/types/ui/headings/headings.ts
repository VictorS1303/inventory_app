import type { ComponentSize } from '../sizes/sizes'

export type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'

export type HeadingSize = 'xs' | 'sm' | 'base' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl'

export type BaseHeading = 
{
    className?: string
    text: string
    sizes?: ComponentSize
}