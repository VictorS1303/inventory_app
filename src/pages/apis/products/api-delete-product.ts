
import type { APIRoute } from 'astro'
import { pool } from '@/lib/database'
import { deleteProductById } from '@/types/database/queries/queries'
import type { PoolClient } from 'pg'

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

export const DELETE: APIRoute = async ({ request }) =>
{
    let client: PoolClient | null = null
    let transactionStarted = false

    try
    {
        let requestData

        try
        {
            requestData = await request.json()
        }
        catch
        {
            return errorResponse('Invalid request body', 400)
        }

        const productId = requestData.product_id

        if (!productId || typeof productId !== 'string')
        {
            return errorResponse('Product ID is required', 400)
        }

        client = await pool.connect()

        await client.query('BEGIN')
        transactionStarted = true

        const deletedProduct = await deleteProductById(client, productId)

        if (!deletedProduct)
        {
            await client.query('ROLLBACK')
            transactionStarted = false

            return errorResponse('Product not found', 404)
        }

        await client.query('COMMIT')
        transactionStarted = false

        return new Response(
            JSON.stringify({
                success: true,
                message: 'Product deleted successfully',
                data: deletedProduct
            }),
            {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            }
        )
    }
    catch (error)
    {
        if (client && transactionStarted)
        {
            try
            {
                await client.query('ROLLBACK')
            }
            catch (rollbackError)
            {
                console.error('Failed to rollback product deletion:', rollbackError)
            }
        }

        console.error('Failed to delete product:', error)

        return errorResponse('Failed to delete product', 500)
    }
    finally
    {
        client?.release()
    }
}
