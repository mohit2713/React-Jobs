import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "jobportal",
  password: "supercell",
  port: 5432,
});

export default pool;
