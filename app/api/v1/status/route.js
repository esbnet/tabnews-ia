import { Pool } from "pg";
import packageJson from "../../../../package.json" with { type: "json" };

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { rows } = await pool.query(`
      SELECT
        current_setting('max_connections')::integer AS max_connections,
        current_setting('server_version') AS version,
        (
          SELECT count(*)::integer
          FROM pg_stat_activity
          WHERE datname = current_database()
            AND backend_type = 'client backend'
        ) AS open_connections
    `);

    return Response.json({
      date: new Date().toISOString(),
      version: packageJson.version,
      database: { ...rows[0], version: "999.0" },
    });
  } catch (error) {
    console.error(
      "Não foi possível consultar o status do banco de dados.",
      error,
    );
    return Response.json(
      { error: "Banco de dados indisponível." },
      { status: 503 },
    );
  }
}
