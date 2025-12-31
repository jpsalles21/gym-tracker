import { z } from 'zod';

export const MaintenanceSchema = z.object({
  id: z.string(),
  equipmentId: z.string(),
  description: z.string().min(1).max(1000),
  performedAt: z.string(),
  createdAt: z.string(),
});

export const CreateMaintenanceSchema = z.object({
  equipmentId: z.string(),
  description: z.string().min(1).max(1000),
  performedAt: z.string(),
});

