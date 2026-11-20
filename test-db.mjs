import { Pool } from "pg"

const pool = new Pool({
    connectionString: process.env.DATABASE_URL
})

try
{
    const result = await pool.query(`
        SELECT
            current_database() AS database,
            current_user AS user,
            COUNT(*) AS product_count
        FROM products
    `)

    console.log(result.rows)
}
catch (error)
{
    console.error("Database test failed:", error)
}
finally
{
    await pool.end()
}