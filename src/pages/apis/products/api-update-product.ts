import type { APIRoute } from 'astro'
import { pool } from '@/lib/database'
import { updateProductById } from '@/types/database/queries/queries'
import { saveProductImage, deleteProductImage } from '@/lib/utils/image_storage/product_image_storage'
import { PRODUCT_PURCHASE_PRICE_MIN, PRODUCT_SALES_PRICE_MIN, validateImageRegex, validateProductCategoryRegex, validateProductNameRegex, validateProductPurchasePriceRegex, validateProductSalesPriceRegex, validateProductCurrentStockAmountRegex, validateProductMinimumStockAmountRegex, validateProductOpeningStockAmountRegex } from '@/lib/utils/validators/regex_validators'
import type { UpdateProduct } from '@/types/database/products'
import type { UpdateProductStockAndPricing } from '@/lib/types/apis/stocks/requests'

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

export const PATCH: APIRoute = async ({ request }) =>
{
    let client
    let newProductImagePath: string | null = null

    try
    {
        client = await pool.connect()

        // GET FORM DATA //
        const formData = await request.formData()

        const productId = formData.get('product_id')

        if(typeof productId !== 'string' || productId.trim() === '')
        {
            return errorResponse('Product ID is missing or invalid', 400)
        }

        // PRODUCT TO BE UPDATED //
        const productToBeUpdated = await client.query(
            'SELECT * FROM products WHERE id = $1',
            [productId]
        )

        if(productToBeUpdated.rows.length === 0)
        {
            return errorResponse('There is no product to be updated', 404)
        }

        const existingProduct = productToBeUpdated.rows[0]

        // VALIDATE PRODUCT NAME //
        const productItemName = formData.get('product_item_name')

        if(typeof productItemName !== 'string' || !productItemName.trim())
        {
            return errorResponse('Product name is required', 400)
        }

        const productItemNameValidationError = validateProductNameRegex(productItemName)

        if(productItemNameValidationError)
        {
            return errorResponse(productItemNameValidationError, 400)
        }

        // VALIDATE PRODUCT PURCHASE PRICE //
        const productPurchasePrice = formData.get('product_purchase_price')

        if(typeof productPurchasePrice !== 'string' || !productPurchasePrice.trim())
        {
            return errorResponse(`Product must have a minimum purchase price of ${PRODUCT_PURCHASE_PRICE_MIN}`, 400)
        }

        const productPurchasePriceValidationError = validateProductPurchasePriceRegex(productPurchasePrice)

        if(productPurchasePriceValidationError)
        {
            return errorResponse(productPurchasePriceValidationError, 400)
        }

        // VALIDATE PRODUCT SALES PRICE //
        const productSalesPrice = formData.get('product_sales_price')

        if(typeof productSalesPrice !== 'string' || !productSalesPrice.trim())
        {
            return errorResponse(`Product must have a minimum sales price of ${PRODUCT_SALES_PRICE_MIN}`, 400)
        }

        const productSalesPriceValidationError = validateProductSalesPriceRegex(productSalesPrice)

        if(productSalesPriceValidationError)
        {
            return errorResponse(productSalesPriceValidationError, 400)
        }

        // VALIDATE PRODUCT IMAGE (OPTIONAL ON UPDATE) //
        const productImage = formData.get('product_image')

        if(productImage !== null && !(productImage instanceof File))
        {
            return errorResponse('Product image is invalid', 400)
        }

        const newProductImage =
            productImage instanceof File && productImage.size > 0
                ? productImage
                : null

        if(newProductImage)
        {
            const imageValidationError = validateImageRegex(newProductImage)

            if(imageValidationError)
            {
                return errorResponse(imageValidationError, 400)
            }
        }

        // VALIDATE MINIMUM STOCK AMOUNT //
        const minimumStockAmount = formData.get('minimum_stock_amount') as string | null

        const minimumStockAmountValidationError = validateProductMinimumStockAmountRegex(minimumStockAmount ?? '')

        if(minimumStockAmountValidationError)
        {
            return errorResponse(minimumStockAmountValidationError, 400)
        }

        // VALIDATE OPENING STOCK AMOUNT //
        const openingStockAmount = formData.get('opening_stock_amount') as string | null

        const openingStockAmountValidationError = validateProductOpeningStockAmountRegex(openingStockAmount ?? '')

        if(openingStockAmountValidationError)
        {
            return errorResponse(openingStockAmountValidationError, 400)
        }

        // VALIDATE CURRENT STOCK AMOUNT //
        const currentStockAmount = formData.get('current_stock_amount') as string | null

        const currentStockAmountValidationError = validateProductCurrentStockAmountRegex(currentStockAmount ?? '')

        if(currentStockAmountValidationError)
        {
            return errorResponse(currentStockAmountValidationError, 400)
        }

        // VALIDATE PRODUCT CATEGORY //
        const productItemCategory = existingProduct.product_category_id

        if(productItemCategory === null)
        {
            return errorResponse('Product must belong to a category', 400)
        }

        const productItemCategoryError = validateProductCategoryRegex(productItemCategory)

        if(productItemCategoryError)
        {
            return errorResponse(productItemCategoryError, 400)
        }

        const categoryResult = await client.query(
            'SELECT id FROM product_categories WHERE id = $1',
            [productItemCategory]
        )

        if(categoryResult.rows.length === 0)
        {
            return errorResponse('Product category does not exist', 400)
        }

        // SAVE NEW IMAGE (ONLY WHEN ONE WAS SENT) //
        if(newProductImage)
        {
            newProductImagePath = await saveProductImage(newProductImage)
        }

        // PREPARE UPDATED PRODUCT DATA //
        const productData: UpdateProduct =
        {
            product_category_id: productItemCategory,
            product_item_image: newProductImagePath ?? existingProduct.product_item_image,
            product_item_name: productItemName.trim()
        }

        const productStockAndPricing: UpdateProductStockAndPricing =
        {
            opening_stock_amount: Number(openingStockAmount),
            current_stock_amount: Number(currentStockAmount),
            minimum_stock_amount: Number(minimumStockAmount),
            product_purchase_price: Number(productPurchasePrice),
            product_sales_price: Number(productSalesPrice)
        }

        // UPDATE PRODUCT //
        const updatedProduct = await updateProductById(
            client,
            productId,
            productData,
            productStockAndPricing
        )

        if(!updatedProduct)
        {
            // DELETE NEW IMAGE IF UPDATE FAILED //
            if(newProductImagePath)
            {
                try
                {
                    await deleteProductImage(newProductImagePath)
                }
                catch(imageDeleteError)
                {
                    console.error('Error deleting new product image:', imageDeleteError)
                }
            }

            return errorResponse('Failed to update product', 500)
        }

        // DELETE OLD IMAGE AFTER SUCCESSFUL UPDATE //
        if(newProductImagePath && existingProduct.product_item_image)
        {
            try
            {
                await deleteProductImage(existingProduct.product_item_image)
            }
            catch(imageDeleteError)
            {
                console.error('Error deleting old product image:', imageDeleteError)
            }
        }

        return new Response(
            JSON.stringify({
                success: true,
                product: updatedProduct
            }),
            {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            }
        )
    }
    catch (error)
    {
        // DELETE NEW IMAGE IF ANYTHING THREW AFTER IT WAS SAVED //
        if(newProductImagePath)
        {
            try
            {
                await deleteProductImage(newProductImagePath)
            }
            catch(imageDeleteError)
            {
                console.error('Error deleting new product image:', imageDeleteError)
            }
        }

        console.error('Failed to edit product:', error)

        return errorResponse('Failed to edit product', 500)
    }
    finally
    {
        client?.release()
    }
}