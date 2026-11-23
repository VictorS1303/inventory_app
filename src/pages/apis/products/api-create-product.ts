
import type { APIRoute } from 'astro'
import { pool } from '@/lib/database'
import { saveProductImage, deleteProductImage } from '@/lib/utils/image_storage/product_image_storage'

import {
    PRODUCT_OPENING_AMOUNT_MIN,
    PRODUCT_PURCHASE_PRICE_MIN,
    PRODUCT_SALES_PRICE_MIN,
    validateProductNameRegex,
    validateProductCategoryRegex,
    validateProductOpeningStockAmountRegex,
    validateProductPurchasePriceRegex,
    validateProductSalesPriceRegex,
    validateImageRegex
} from '@/lib/utils/validators/regex_validators'

import type { CreateProduct, CreateProductStock } from '@/types/database/products'


const errorResponse = (error: string, status: number) =>
{
    return new Response(
        JSON.stringify({ success: false, error }),
        {
            status,
            headers: { 'Content-Type': 'application/json' }
        }
    )
}

export const POST: APIRoute = async ({ request }) =>
{
    // GET FORM DATA //
    let formData: FormData

    try
    {
        formData = await request.formData()
    }
    catch
    {
        return errorResponse('Invalid request data.', 400)
    }

    // GET FORM FIELDS //
    
    // PRODUCT ITEM NAME //
    const productItemName = formData.get('product_item_name') as string | null

    if(!productItemName?.trim())
    {
        return errorResponse('Product must have a name', 400)
    }

    const productItemNameValidationError = validateProductNameRegex(productItemName)

    if(productItemNameValidationError)
    {
        return errorResponse(productItemNameValidationError, 400)
    }

    // PRODUCT ITEM CATEGORY //
    const productItemCategory = formData.get('product_category_id') as string | null

    if(!productItemCategory?.trim())
    {
        return errorResponse('Product must belong to a category', 400)
    }

    const productItemCategoryValidationError = validateProductCategoryRegex(productItemCategory)

    if(productItemCategoryValidationError)
    {
        return errorResponse(productItemCategoryValidationError, 400)
    }

    // PRODUCT OPENING STOCK AMOUNT //
    const productOpeningStockAmount = formData.get('opening_stock_amount') as string | null

    if(!productOpeningStockAmount?.trim())
    {
        return errorResponse(`Product opening stock must be at least ${PRODUCT_OPENING_AMOUNT_MIN}`, 400)
    }

    const productOpeningStockAmountValidationError = validateProductOpeningStockAmountRegex(productOpeningStockAmount)

    if(productOpeningStockAmountValidationError)
    {
        return errorResponse(productOpeningStockAmountValidationError, 400)
    }

    // PRODUCT UNIT PURCHASE PRICE //
    const productUnitPurchasePrice = formData.get('product_purchase_price') as string | null

    if(!productUnitPurchasePrice?.trim())
    {
        return errorResponse(`Product must have a minimum purchase price of ${PRODUCT_PURCHASE_PRICE_MIN}`, 400)
    }

    const productUnitPurchasePriceValidationError = validateProductPurchasePriceRegex(productUnitPurchasePrice)

    if(productUnitPurchasePriceValidationError)
    {
        return errorResponse(productUnitPurchasePriceValidationError, 400)
    }


    // PRODUCT UNIT SALES PRICE //
    const productUnitSalesPrice = formData.get('product_sales_price') as string | null

    if(!productUnitSalesPrice?.trim())
    {
        return errorResponse(`Product must have a minimum sales price of ${PRODUCT_SALES_PRICE_MIN}`, 400)
    }

    const productUnitSalesPriceValidationError = validateProductSalesPriceRegex(productUnitSalesPrice)

    if(productUnitSalesPriceValidationError)
    {
        return errorResponse(productUnitSalesPriceValidationError, 400)
    }


    // PRODUCT IMAGE //
    const productImage = formData.get('product_image') as File | null

    if(!(productImage instanceof File))
    {
        return errorResponse('Product must have a valid image.', 400)
    }

    const imageValidationError = validateImageRegex(productImage)

    if(imageValidationError)
    {
        return errorResponse(imageValidationError, 400)
    }


    // NORMALIZING INPUTS //
    const normalizedProductItemName = productItemName.trim()
    const normalizedProductItemCategory = productItemCategory.trim()
    const normalizedProductOpeningStockAmount = Number(productOpeningStockAmount.trim())
    const normalizedProductItemUnitPurchasePrice = Number(productUnitPurchasePrice.trim())
    const normalizedProductItemUnitSalesPrice = Number(productUnitSalesPrice.trim())

    // VALIDATE PRODUCT CATEGORY EXISTENCE
    const categoryResult = await pool.query(
        'SELECT id FROM product_categories WHERE id = $1',
        [normalizedProductItemCategory]
    )

    if(categoryResult.rowCount === 0)
    {
        return errorResponse('Selected product category does not exist.', 400)
    }

    // CHECK FOR EXISTING PRODUCT //
    const existingProductResult = await pool.query(
        'SELECT id FROM products WHERE product_item_name = $1 AND product_category_id = $2',
        [normalizedProductItemName, normalizedProductItemCategory]
    )

    if(existingProductResult.rows.length > 0)
    {
        return errorResponse('Product with this name already exists', 409)
    }


    const newProductStockObj: CreateProductStock =
    {
        opening_stock: normalizedProductOpeningStockAmount,
        current_stock: normalizedProductOpeningStockAmount,
        minimum_stock: 0,
        product_purchase_price: normalizedProductItemUnitPurchasePrice,
        product_sales_price: normalizedProductItemUnitSalesPrice,
        amount_sold: 0
    }

    // ACQUIRE DATABASE CLIENT //
    const client = await pool.connect()

    let newProductId: string
    let productImagePath: string | null = null

    // START DATABASE TRANSACTION (ENSURES RELATED DATABASE OPERATIONS SUCCEED OR FAIL TOGETHER) //
    try
    {
        await client.query('BEGIN')

        // SAVE PRODUCT IMAGE
        productImagePath = await saveProductImage(productImage)

        // CREATE PRODUCT OBJECT
        const newProductObj: CreateProduct =
        {
            product_category_id: normalizedProductItemCategory,
            product_item_image: productImagePath,
            product_item_name: normalizedProductItemName
        }

        const productResult = await client.query(
            `INSERT INTO products
            (
                product_category_id,
                product_item_image,
                product_item_name
            )
            VALUES($1, $2, $3)
            RETURNING id
            `,
            [
                newProductObj.product_category_id,
                newProductObj.product_item_image,
                newProductObj.product_item_name
            ]
        )

        if(!productResult.rows[0]?.id)
        {
            throw new Error('Product ID was not returned after insertion.')
        }

        newProductId = productResult.rows[0].id

        await client.query(
            `INSERT INTO stock
            (
                product_id,
                opening_stock,
                current_stock,
                minimum_stock,
                product_purchase_price,
                product_sales_price,
                amount_sold
            )
            VALUES($1, $2, $3, $4, $5, $6, $7)
            `,
            [
                newProductId,
                newProductStockObj.opening_stock,
                newProductStockObj.current_stock,
                newProductStockObj.minimum_stock,
                newProductStockObj.product_purchase_price,
                newProductStockObj.product_sales_price,
                newProductStockObj.amount_sold
            ]
        )

        await client.query('COMMIT')
    }
    catch(error)
    {
        // ROLLBACK TRANSACTIONS
        try
        {
            await client.query('ROLLBACK')
        }
        catch(rollbackError)
        {
            console.error('Error rolling back product creation:', rollbackError)
        }

        // DELETE UPLOADED IMAGE IF PRODUCT CREATION FAILS
        if(productImagePath)
        {
            try
            {
                await deleteProductImage(productImagePath)
            }
            catch(imageDeleteError)
            {
                console.error('Error deleting product image:', imageDeleteError)
            }
        }

        console.error('Error creating product:', error)

        return errorResponse('Failed to create product', 500)
    }
    finally
    {
        client.release()
    }

    return new Response(
        JSON.stringify
        (
            {
                success: true,
                productId: newProductId
            }
        ),
        {
            status: 201,
            headers: {
                'Content-Type': 'application/json'
            }
        }
    )
}
