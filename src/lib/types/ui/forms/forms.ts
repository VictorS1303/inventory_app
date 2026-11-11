export type BaseForm = 
{
    className?: string
    id: string
}

// AUTHENTICATION FORMS //
export type RegisterForm = BaseForm


export type LoginForm = BaseForm


export type ResetPasswordForm = BaseForm


export type UpdateUserNameForm = BaseForm


export type UpdateEmailForm = BaseForm


// INVENTORY FORMS //
export type AddProductForm = BaseForm

export type UpdateProductForm = BaseForm

export type DeleteProductForm = BaseForm