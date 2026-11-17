import { tv } from "tailwind-variants";

export const button = tv({
  // base: [
  //   "inline-flex items-center justify-center gap-1.5 rounded-md font-medium whitespace-nowrap",
  //   "[&_svg]:pointer-events-none [&_svg]:shrink-0",
  //   "transition-all outline-none focus-visible:ring-3",
  //   "disabled:pointer-events-none disabled:opacity-50",
  //   "data-disabled:pointer-events-none data-disabled:opacity-50",
  //   "aria-invalid:border-error aria-invalid:focus-visible:ring-error/40",
  // ],
  variants: {
    variant: {
      default: "bg-foreground text-background hover:bg-foreground/90 focus-visible:ring-outline/50",
      primary: "bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:ring-primary/50",
      secondary: "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] focus-visible:ring-secondary/50",
      outline: "dark:border-input focus-visible:ring-outline/50 bg-background dark:bg-input/30 focus-visible:border-outline hover:bg-muted dark:hover:bg-input/50 hover:text-foreground border shadow-xs",
      ghost: "hover:bg-muted hover:text-foreground focus-visible:ring-outline/50",
      info: "bg-info text-info-foreground hover:bg-info/90 focus-visible:ring-info/50",
      success: "bg-success text-success-foreground hover:bg-success/90 focus-visible:ring-success/50",
      warning: "bg-warning text-warning-foreground hover:bg-warning/90 focus-visible:ring-warning/50",
      error: "bg-error text-error-foreground hover:bg-error/90 focus-visible:ring-error/50",

      button_secondary: 'bg-(--secondary-color) h-fit w-fit p-3 rounded-md text-(--primary-color)',
      dialog_action_button_secondary: 'bg-(--secondary-color) text-(--primary-color) h-[35px] w-full p-3',
      text_link: 'text-(--secondary-color) bg-transparent m-0 w-fit border-b-1 border-(--secondary-color) rounded-none',
      back_button: 'text-(--tertiary-color) border-b-1 border-(--tertiary-color) rounded-none p-0 px-0 py-0 m-0 mx-0 my-0 w-fit h-fit',
      action_button: 'text-(--primary-color) bg-(--secondary-color) h-fit w-fit',
      menu_open_button: 'cursor-pointer bg-transparent',
      menu_link: 'text-(--secondary-color) uppercase font-semibold tracking-wide',
      menu_link_lg: 'text-(--secondary-color) uppercase font-semibold tracking-wide',
      menu_link_xl: 'text-(--secondary-color) uppercase font-semibold tracking-wide',
      close_x_button: 'absolute top-4 right-4 bg-(--secondary-color) h-[30px] w-[30px] mb-6',
      edit_button: 'bg-transparent text-(--tertiary-color) border-b-1 border-(--tertiary-color) h-fit w-fit p-0 px-0 py-0 m-0 mx-0 my-0 min-h-0 min-w-0 whitespace-nowrap',
      submit_button: 'bg-(--secondary-color) mt-2 h-fit w-full text-(--primary-color) uppercase font-semibold tracking-wide rounded-md mt-4',
    },
    size: {
      xs: 'h-fit w-fit text-sm',
      sm: "h-9 text-sm has-[>svg]:px-3 [&_svg:not([class*='size-'])]:size-3.5",
      md: "h-11 text-base [&_svg:not([class*='size-'])]:size-4.5",
      lg: "h-12 px-8 text-lg has-[>svg]:px-6 [&_svg:not([class*='size-'])]:size-5",
      "icon-sm": "size-9 [&_svg:not([class*='size-'])]:size-3.5",
      icon: "size-11 [&_svg:not([class*='size-'])]:size-4.5",
      "icon-lg": "size-12 [&_svg:not([class*='size-'])]:size-5",
      submit_button: 'h-fit',
      menu_link: 'text-(--secondary-color) uppercase text-3xl',
      menu_link_lg: 'text-(--secondary-color) uppercase text-4xl',
      menu_link_xl: 'text-(--secondary-color) uppercase text-5xl',
      edit_button_sm: 'p-0 m-0 text-sm',
      delete_button_sm: 'p-0 m-0 text-sm',
    },
  },
  compoundVariants: [
  {
    variant: ["menu_link", "menu_link_lg", "menu_link_xl"],
    class: "h-fit w-fit p-0 text-3xl",
  },
  {
    variant: "menu_link_lg",
    class: "text-4xl",
  },
  {
    variant: "menu_link_xl",
    class: "text-5xl",
  },
],
  defaultVariants: {
    variant: "default",
    size: "md",
  },
});