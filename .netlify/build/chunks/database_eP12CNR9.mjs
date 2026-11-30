import { Pool } from "pg";
// src/lib/database.ts
var pool = new Pool({ connectionString: process.env.DATABASE_URL });
export { pool as t };
