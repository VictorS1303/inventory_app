import type { Product } from './types'

// Requests
export type CreateProductRequest =
{
    product_type: string
    product_name: string
}

type CreateBase =
{
    id: string
}

export type UpdateProductTypeRequest = CreateBase &
{
    product_type: string
}

export type UpdateProductNameRequest = CreateBase &
{
    product_name: string
}

export type UpdateProductRequest = UpdateProductTypeRequest
    & Pick<UpdateProductNameRequest, 'product_name'>


export type DeleteProductRequest =
{
    id: string
}

// Responses
export type GetAllProductsResponse =
{
    products: Product[]
}

export type GetSingleProductResponse =
{
    product: Product
}

export type CreateProductResponse =
{
    product: Product
}

export type UpdateProductResponse =
{
    product: Product
}

// The product?: Product is for optional returning of the deleted product
export type DeleteProductResponse =
{
    product?: Product

    success: boolean
    message: string
}