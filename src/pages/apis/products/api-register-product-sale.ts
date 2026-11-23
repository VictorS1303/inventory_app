import type { APIRoute } from 'astro'
import { pool } from '@/lib/database'
import { registerSale } from '@/types/database/queries/queries'
import { validateSaleQuantityRegex } from '@/lib/utils/validators/regex_validators'


export const POST: APIRoute = async ({ request }) =>
{
    let client

    try
    {
        const requestData = await request.json()

        const productId = requestData.product_id
        const quantitySold = String(requestData.quantity_sold ?? '')

        if (!productId || typeof productId !== 'string')
        {
            return new Response(
                JSON.stringify({
                    success: false,
                    message: 'Product ID is required'
                }),
                { status: 400 }
            )
        }

        const quantityValidation = validateSaleQuantityRegex(quantitySold)

        if (quantityValidation)
        {
            return new Response(
                JSON.stringify({
                    success: false,
                    message: quantityValidation
                }),
                { status: 400 }
            )
        }

        client = await pool.connect()

        await client.query('BEGIN')

        const updatedStock = await registerSale(
            client,
            productId,
            Number(quantitySold)
        )

        if (!updatedStock)
        {
            await client.query('ROLLBACK')

            return new Response(
                JSON.stringify({
                    success: false,
                    message: 'Product not found or insufficient stock'
                }),
                { status: 409 }
            )
        }

        await client.query('COMMIT')

        return new Response(
            JSON.stringify({
                success: true,
                message: 'Sale registered successfully',
                data: updatedStock
            }),
            { status: 200 }
        )
    }
    catch (error)
    {
        if (client)
        {
            try
            {
                await client.query('ROLLBACK')
            }
            catch (rollbackError)
            {
                console.error('Failed to rollback sale:', rollbackError)
            }
        }

        console.error('Failed to register sale:', error)

        return new Response(
            JSON.stringify({
                success: false,
                message: 'Failed to register sale'
            }),
            { status: 500 }
        )
    }
    finally
    {
        client?.release()
    }
}