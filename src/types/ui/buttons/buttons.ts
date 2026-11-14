export type BaseButton =
{
    className?: string,
    id?: string
}

// GLOBAL BACK BUTTON //
export type GlobalBackButton = BaseButton &
{
    href: string
}

// DIALOG BUTTONS //
export type DialogCloseButton = BaseButton &
{
    icon?: string
    text?: string
}

export type DialogBackButton = BaseButton &
{
    icon: string
}

export type DialogLogOutButton = BaseButton &
{
    type: 'button'
    text: string
}

// ACTION BUTTONS //
export type ProductOverviewCardActionButton = BaseButton &
{
    icon: string
    for: string
    action_dialog: string
}

// FORM BUTTONS //
export type BaseFormButton = BaseButton &
{
    type: 'submit' | 'reset' | 'button'
    text: string
}

export type FormSubmitButton = BaseFormButton &
{
    type: 'submit'
}

// MENU BUTTON //
export type MenuButton = BaseButton &
{
    image_src: string
}