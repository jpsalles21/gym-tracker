import type { D1Database } from "@cloudflare/workers-types";
import type { Maintenance } from "./types";
import type { MaintenanceError } from "./errors";
import type { Result } from "../shared/result";

const mapRowToMaintenance = (row: any): Maintenance => ({
  id: row.id,
  equipmentId: row.equipment_id,
  description: row.description,
  performedAt: row.performed_at,
  createdAt: row.created_at,
});

export const listByEquipment = async (
  db: D1Database,
  equipmentId: string
): Promise<Result<Maintenance[], never>> => {
  const { results } = await db
    .prepare("SELECT * FROM maintenance WHERE equipment_id = ?")
    .bind(equipmentId)
    .all();

  return {
    kind: "ok",
    data: results.map(mapRowToMaintenance),
  };
};

export const create = async (
  db: D1Database,
  data: {
    equipmentId: string;
    description: string;
    performedAt: string;
  }
): Promise<Result<Maintenance, MaintenanceError>> => {
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  try {
    await db
      .prepare(`
        INSERT INTO maintenance (
          id, equipment_id, description, performed_at, created_at
        ) VALUES (?, ?, ?, ?, ?)
      `)
      .bind(id, data.equipmentId, data.description, data.performedAt, createdAt)
      .run();

    const row = await db
      .prepare("SELECT * FROM maintenance WHERE id = ?")
      .bind(id)
      .first();

    if (!row) {
      return {
        kind: "error",
        error: { kind: "NOT_FOUND", maintenanceId: id },
      };
    }

    return {
      kind: "ok",
      data: mapRowToMaintenance(row),
    };
  } catch (error) {
    return {
      kind: "error",
      error: { kind: "DB_ERROR", message: (error as Error).message },
    };
  }
};
