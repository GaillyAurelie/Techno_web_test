import { connection } from "next/server";
import { db } from "@/db";
import { sql } from "drizzle-orm";

export async function GET() {
  // Empêche l'exécution pendant la génération statique.
  await connection();

  try {
    await db.execute(sql`SELECT 1`);

    return Response.json({
      status: "ok",
      database: "connected",
    });
  } catch (error) {
    console.error("[health] Database check failed:", error);

    return Response.json(
      {
        status: "error",
        database: "disconnected",
      },
      { status: 503 },
    );
  }
}