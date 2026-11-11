import { Pool } from "pg"

export const pool = new Pool({
    connectionString: import.meta.env.DATABASE_URL
})