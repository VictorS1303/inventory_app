
import type { APIRoute } from 'astro'
import { pool } from '@/lib/database'
import { getProducts } from '@/types/database/queries/queries'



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

export const GET: APIRoute = async () =>
{
    let client

    try
    {
        client = await pool.connect()

        // Get products
        const products = await getProducts()


        // Return products
        return new Response(
            JSON.stringify({
                success: true,
                products
            }),
            {
                status: 200,
                headers: { 'Content-Type': 'application/json' }
            }
        )
    }
    catch (error)
    {
        console.error('Failed to fetch products:', error)

        return errorResponse('Failed to fetch products', 500)
    }
    finally
    {
        client?.release()
    }
}
