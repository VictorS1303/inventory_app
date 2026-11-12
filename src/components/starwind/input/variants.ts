import { tv } from "tailwind-variants"

export const input = tv({
    base: [
        "border-input dark:bg-input/30 text-foreground w-full rounded-md border bg-transparent shadow-xs",
        "transition-[color,box-shadow]",
        "file:text-foreground file:my-auto file:mr-4 file:h-full file:border-0 file:bg-transparent file:text-sm file:font-medium",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "data-error-visible:border-error",
        "peer placeholder:text-muted-foreground",
    ],
    variants: {
        size: {
            sm: "h-9 px-2 text-sm",
            md: "h-11 px-3 text-base",
            lg: "h-12 px-4 text-lg",
        },
        variant: {
            default_input: "border-3 border-(--tertiary-color) text-md text-(--secondary-color) transition duration-150 ease-in focus:ring-0 focus:outline-none focus-visible:ring-0 focus-visible:outline-none focus:border-(--secondary-color) placeholder:text-(--tertiary-color) placeholder:text-sm",
        },
    },
    defaultVariants: {
        size: "md",
        variant: "default_input",
    },
})