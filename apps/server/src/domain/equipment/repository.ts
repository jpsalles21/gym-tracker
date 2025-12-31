import type { D1Database } from "@cloudflare/workers-types"
import type { Equipment } from "./types"
import type { EquipmentError } from "./errors"
import type { Result } from "../shared/result"

const mapRowToEquipment = (row: any): Equipment => ({
    id: row.id,
    name: row.name,
    category: row.category,
    status: row.status,
    lastMaintenanceAt: row.last_maintenance_at,
    notes: row.notes,
    createdAt: row.created_at,
})

export const list = async (
    db: D1Database
): Promise<Result<Equipment[], EquipmentError>> => {
    try {
        const { results } = await db.prepare(
            `SELECT * FROM equipment ORDER BY created_at DESC`
        ).all();

        return {
            kind: "ok",
            data: results.map(mapRowToEquipment)
        };

    } catch (error) {
        return {
            kind: "error",
            error: { kind: "DB_ERROR", message: (error as Error).message }
        };
    }
}

export const getById = async (
    db: D1Database,
    id: string
): Promise<Result<Equipment, EquipmentError>> => {
    try {
        const row = await db
            .prepare(`SELECT * FROM equipment WHERE id = ?`)
            .bind(id)
            .first();
        if (!row) {
            return {
                kind: "error",
                error: { kind: "NOT_FOUND", equipmentId: id }
            };
        }
        return {
            kind: "ok",
            data: mapRowToEquipment(row)
        };
    } catch (error) {
        return {
            kind: "error",
            error: { kind: "DB_ERROR", message: (error as Error).message }
        };
    }
}

export const create = async (
    db: D1Database,
    data: {
        name: string;
        category: string;
        notes?: string | null;
    }
): Promise<Result<Equipment, EquipmentError>> => {

    const id = crypto.randomUUID();
    const createdAt = new Date().toISOString();
    try {
        await db
            .prepare(`
        INSERT INTO equipment (
          id, name, category, status, notes, created_at
        ) VALUES (?, ?, ?, ?, ?, ?)
      `)
            .bind(
                id,
                data.name,
                data.category,
                "active",
                data.notes ?? null,
                createdAt
            )
            .run();

        return getById(db, id);
    }
    catch (error) {
        return {
            kind: "error",
            error: { kind: "DB_ERROR", message: (error as Error).message }
        };
    }

}

export const updateStatus = async (
    db: D1Database,
    id: string,
    status: string,
): Promise<Result<Equipment, EquipmentError>> => {
    try {
        const result = await db
            .prepare(`UPDATE equipment SET status = ? WHERE id = ?`)
            .bind(status, id)
            .run();
                
        if (result.meta.changes === 0) {
            return {
                kind: "error",
                error: { kind: "NOT_FOUND", equipmentId: id }
            };
        }

        return getById(db, id);
    } catch (error) {
        return {
            kind: "error",
            error: { kind: "DB_ERROR", message: (error as Error).message }
        };
    }
}
