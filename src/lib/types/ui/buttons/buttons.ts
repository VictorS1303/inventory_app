export type BaseButton =
{
    className?: string
    id?: string
}


// DIALOG BUTTONS //
export type DialogCloseButton = BaseButton &
{
    icon?: string
    text?: string
}

export type DialogBackButton = BaseButton &
{
    href?: string
    icon: string
}

export type DialogLogOutButton = BaseButton &
{
    type: 'button'
    text: string
}


// FORM BUTTONS //
export type BaseFormButton = BaseButton &
{
    type: 'submit' | 'reset' | 'button'
    text: string
}

export type FormSubmitButton = BaseFormButton &
{
    variant?: string
    type: 'submit'
}

// CREATE BUTTONS //
export type CreateInventoryItemButton = BaseButton &
{
    icon: string
}

export type EditInventoryOverviewCardButton = BaseButton &
{
    icon: string
}

export type DeleteInventoryOverviewCardButton = BaseButton &
{
    icon: string
}