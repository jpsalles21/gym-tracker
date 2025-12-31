export type EquipmentError = 
| { kind : "NOT_FOUND"; equipmentId: string }
| { kind : "DB_ERROR"; message?: string }
| { kind : "NOT_IMPLEMENTED"; message: string }