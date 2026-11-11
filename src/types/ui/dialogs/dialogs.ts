export type BaseDialog =
{
    className?: string
    id?: string
    heading: string
    paragraph: string
}

// Used for the when dialog has to have the close x button in the top right corner
export type CloseDialog = BaseDialog &
{
    dialog_type: 'close'
}

// Used for the when dialog has to have the back arrow button in the top left corner
export type BackDialog = BaseDialog &
{
    dialog_type: 'back'
}

export type Dialog =
    | CloseDialog
    | BackDialog