import type { ProductCategory } from '@/types/database/product_categories'

export type BaseForm = 
{
    className?: string
    id: string
}

// AUTHENTICATION FORMS //
export type RegisterForm = BaseForm


export type LoginForm = BaseForm


export type ResetPasswordForm = BaseForm


export type UpdateUserNameForm = BaseForm &
{
    userId: string
}


export type EditUserEmailForm = BaseForm &
{
    userId: string,
    currentUserEmail: string
}


// INVENTORY FORMS //
export type AddProductForm = BaseForm &
{
    productCategories: ProductCategory[]
}


export type UpdateProductForm = BaseForm

export type DeleteProductForm = BaseForm