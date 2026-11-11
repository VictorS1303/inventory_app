export type BaseInput =
{
    className?: string
    id: string
    type: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search'
    name: string
    value: string | number
    required?: boolean
    placeholder?: string
}