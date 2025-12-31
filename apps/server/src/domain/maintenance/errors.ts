export type MaintenanceError =
  | { kind: "DB_ERROR"; message: string }
  | { kind: "NOT_FOUND"; maintenanceId: string };
