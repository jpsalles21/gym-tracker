-- Migration number: 0001 	 2025-12-30T21:21:47.726Z
CREATE TABLE equipment (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  status TEXT NOT NULL,
  last_maintenance_at TEXT,
  notes TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE maintenance (
  id TEXT PRIMARY KEY,
  equipment_id TEXT NOT NULL,
  description TEXT NOT NULL,
  performed_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  FOREIGN KEY (equipment_id) REFERENCES equipment(id)
);
