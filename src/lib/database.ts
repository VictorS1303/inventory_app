import { Pool } from "pg"

export const pool = new Pool({
    connectionString: import.meta.env.DATABASE_URL
    // connectionString: process.env.DATABASE_URL
})

console.log('DATABASE_URL exists:', !!process.env.DATABASE_URL)
console.log('DATABASE_URL type:', typeof process.env.DATABASE_URL)