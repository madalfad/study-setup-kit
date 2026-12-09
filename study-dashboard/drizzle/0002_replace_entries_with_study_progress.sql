DROP TABLE entries;
--> statement-breakpoint
CREATE TABLE objective_progress (
  objective_id TEXT PRIMARY KEY NOT NULL,
  status TEXT NOT NULL DEFAULT 'not_started' CHECK (status IN ('not_started', 'learning', 'covered')),
  note TEXT NOT NULL DEFAULT '',
  updated_at INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE study_settings (
  id INTEGER PRIMARY KEY NOT NULL,
  target_date TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);