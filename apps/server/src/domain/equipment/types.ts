export type EquipmentStatus = 
    | "active"
    | "broken"
    | "maintenance";

export type Equipment = { 
    id: string;
    name: string; 
    category: string;
    status: EquipmentStatus;
    lastMaintenanceAt: string | null;
    notes: string | null;
    createdAt: string;
}
