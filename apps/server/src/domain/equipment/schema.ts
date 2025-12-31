import { z } from "zod";
import type { EquipmentStatus } from "./types";

export const EquipmentStatusSchema = z.enum([
    "active",
    "broken",
    "maintenance"
] satisfies readonly EquipmentStatus[]);


export const EquipmentSchema = z.object({
    id: z.string(),
    name: z.string().min(1).max(100),
    category: z.string().min(1).max(100),
    status: EquipmentStatusSchema,
    lastMaintenanceAt: z.string().nullable(),
    notes: z.string().max(500).nullable(),
    createdAt: z.string(),
})

export const CreateEquipmentSchema = z.object({
    name: z.string().min(1).max(100),
    category: z.string().min(1).max(100),
    notes: z.string().max(500).nullable().optional(),
})


export const UpdateEquipmentInputSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("status"),
    id: z.string(),
    status: EquipmentStatusSchema,
  }),
  z.object({
    kind: z.literal("details"),
    id: z.string(),
    name: z.string().min(1).optional(),
    category: z.string().min(1).optional(),
    notes: z.string().nullable().optional(),
  }),
]);
