import type { APIRoute } from 'astro'
import { pool } from "@/lib/database"

export const GET: APIRoute = async () =>
{
    try
    {
        const result = await pool.query(
            'SELECT * FROM PRODUCTS LIMIT 1'
        )

        return new Response(
            JSON.stringify({
                success: true,
                message: "Database query successful",
                data: result.rows
            }),
            {
                status: 200,
                headers: {
                    "Content-Type": "application/json"
                }
            }
        )
    }
    catch(error)
    {
        console.log('Database query failed', error)

        return new Response(
            JSON.stringify({
                success: false,
                message: "Database query failed",
            }),
            {
                status: 500,
                headers: {
                    "Content-Type": "application/json"
                }
            }
        )
    }
}