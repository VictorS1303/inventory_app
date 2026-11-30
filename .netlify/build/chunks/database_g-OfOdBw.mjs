import { Pool } from "pg";
// src/lib/database.ts
var pool = new Pool({ connectionString: "postgresql://postgres:Victor1303002000@localhost:5432/inventory_app" });
console.log("DATABASE_URL exists:", !!process.env.DATABASE_URL);
console.log("DATABASE_URL type:", typeof process.env.DATABASE_URL);
export { pool as t };
